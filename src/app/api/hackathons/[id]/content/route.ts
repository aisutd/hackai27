// Organizer/admin content management for any hackathon.
// POST: { resource, data }; PATCH: { resource, id?, data }; DELETE: { resource, id }.
// Resources: faq, track, sponsor, schedule; deadlines and keynote are PATCH-only.
// Images use Sponsor.logoUrl; keynote editing covers name/title only.
import { auth } from '@clerk/nextjs/server';
import { Temporal } from 'temporal-polyfill';
import { db } from '../../../../../../prisma/db';

type Context = { params: Promise<{ id: string }> };
type Method = 'POST' | 'PATCH' | 'DELETE';

class HttpError extends Error {
  constructor(readonly status: number, message: string) {
    super(message);
  }
}

function json(value: unknown, status = 200) {
  return Response.json(value, { status, headers: { 'Cache-Control': 'no-store' } });
}

function failure(error: unknown) {
  return error instanceof HttpError
    ? json({ error: error.message }, error.status)
    : json({ error: 'Unable to manage hackathon content' }, 500);
}

async function authorize() {
  const { userId } = await auth();
  if (!userId) throw new HttpError(401, 'Sign in required');
  const user = await db.orm.public.User.where({ clerkId: userId }).select('role').first();
  if (!user || (user.role !== 'ORGANIZER' && user.role !== 'ADMIN')) {
    throw new HttpError(403, 'Organizer or admin access required');
  }
}

function object(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new HttpError(400, 'Expected a JSON object');
  }
  return value as Record<string, unknown>;
}

function fields(data: Record<string, unknown>, allowed: readonly string[]) {
  for (const key of Object.keys(data)) {
    if (!allowed.includes(key)) throw new HttpError(400, `Unknown field: ${key}`);
  }
}

function text(value: unknown): string {
  if (typeof value !== 'string' || !value.trim()) {
    throw new HttpError(400, 'Expected nonempty text');
  }
  return value.trim();
}

function nullable<T>(parse: (value: unknown) => T) {
  return (value: unknown): T | null => value === null ? null : parse(value);
}

function url(value: unknown) {
  const result = text(value);
  try {
    const parsed = new URL(result);
    if (!['https:', 'http:'].includes(parsed.protocol) || parsed.username || parsed.password) {
      throw new Error();
    }
  } catch {
    throw new HttpError(400, 'Expected an absolute HTTP or HTTPS URL');
  }
  return result;
}

function integer(value: unknown) {
  if (typeof value !== 'number' || !Number.isInteger(value) || value < -2147483648 || value > 2147483647) {
    throw new HttpError(400, 'sortOrder must be a 32-bit integer');
  }
  return value;
}

function timestamp(value: unknown): Date {
  // Require a timezone so dates mean the same thing on every server.
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2})$/.test(value)) {
    throw new HttpError(400, 'Expected an ISO timestamp with a timezone');
  }
  try {
    return new Date(Temporal.Instant.from(value).epochMilliseconds);
  } catch {
    throw new HttpError(400, 'Invalid timestamp');
  }
}

function member<const T extends readonly string[]>(values: T) {
  return (value: unknown): T[number] => {
    if (typeof value !== 'string' || !values.includes(value)) {
      throw new HttpError(400, `Expected one of: ${values.join(', ')}`);
    }
    return value as T[number];
  };
}

const tier = member(['TITLE', 'PLATINUM', 'GOLD', 'SILVER', 'BRONZE', 'DONORS']);
const tag = member(['FOOD', 'MANDATORY', 'SIDE_QUEST', 'WORKSHOP']);
function tags(value: unknown) {
  if (!Array.isArray(value)) throw new HttpError(400, 'tags must be an array');
  return [...new Set(value.map(tag))];
}

// Only supplied fields are returned, preserving omitted versus explicitly null.
function parse<S extends Record<string, (value: unknown) => unknown>>(
  data: Record<string, unknown>, schema: S,
): { [K in keyof S]?: ReturnType<S[K]> } {
  fields(data, Object.keys(schema));
  if (Object.keys(data).length === 0) throw new HttpError(400, 'data must not be empty');
  const result: Record<string, unknown> = {};
  for (const key of Object.keys(data)) result[key] = schema[key](data[key]);
  return result as { [K in keyof S]?: ReturnType<S[K]> };
}

function required<T>(value: T | undefined, field: string): T {
  if (value === undefined) throw new HttpError(400, `Missing field: ${field}`);
  return value;
}

const faqFields = { question: text, answer: text, category: nullable(text), sortOrder: integer };
const trackFields = { name: text, description: nullable(text), prizeInfo: nullable(text), sortOrder: integer };
const sponsorFields = { name: text, tier, websiteUrl: nullable(url), logoUrl: nullable(url), sortOrder: integer };
const scheduleFields = {
  title: text, description: nullable(text), location: nullable(text),
  startTime: timestamp, endTime: timestamp, tags,
};
const deadlineFields = {
  applicationOpenAt: timestamp, priorityDeadline: nullable(timestamp),
  applicationCloseAt: timestamp, lateDeadline: nullable(timestamp), rsvpDeadline: nullable(timestamp),
};
const keynoteFields = { keynoteName: nullable(text), keynoteTitle: nullable(text) };

function validateSchedule(event: { startTime: Date; endTime: Date }) {
  if (event.startTime.getTime() >= event.endTime.getTime()) {
    throw new HttpError(400, 'Schedule startTime must precede endTime');
  }
}

function validateDeadlines(event: {
  applicationOpenAt: Date; priorityDeadline: Date | null; applicationCloseAt: Date;
  lateDeadline: Date | null; rsvpDeadline: Date | null; startTime: Date;
}) {
  const dates = [event.applicationOpenAt, event.priorityDeadline, event.applicationCloseAt,
    event.lateDeadline, event.rsvpDeadline, event.startTime].filter((date) => date !== null);
  for (let index = 1; index < dates.length; index++) {
    if (dates[index - 1].getTime() > dates[index].getTime()) {
      throw new HttpError(400, 'Deadlines must follow opening, priority, closing, late, RSVP, event start order');
    }
  }
}

export async function GET(_request: Request, { params }: Context) {
  try {
    await authorize();
    const { id } = await params;
    const event = await db.orm.public.Hackathon.where({ id })
      .select('id', 'name', 'startTime', 'endTime', 'applicationOpenAt', 'priorityDeadline',
        'applicationCloseAt', 'lateDeadline', 'rsvpDeadline', 'keynoteName', 'keynoteTitle')
      .include('faqs', (items) => items.orderBy([(item) => item.sortOrder.asc(), (item) => item.id.asc()]))
      .include('tracks', (items) => items.orderBy([(item) => item.sortOrder.asc(), (item) => item.id.asc()]))
      .include('sponsors', (items) => items.orderBy([
        (item) => item.tier.asc(), (item) => item.sortOrder.asc(), (item) => item.id.asc(),
      ]))
      .include('scheduleItems', (items) => items.orderBy([(item) => item.startTime.asc(), (item) => item.id.asc()]))
      .first();
    if (!event) throw new HttpError(404, 'Hackathon not found');
    return json(event);
  } catch (error) {
    return failure(error);
  }
}

async function mutate(request: Request, { params }: Context, method: Method) {
  try {
    await authorize();
    const { id: hackathonId } = await params;
    let payload: unknown;
    try {
      payload = await request.json();
    } catch {
      throw new HttpError(400, 'Malformed JSON');
    }
    const body = object(payload);
    fields(body, method === 'POST' ? ['resource', 'data']
      : method === 'DELETE' ? ['resource', 'id'] : ['resource', 'id', 'data']);
    const resource = member(['faq', 'track', 'sponsor', 'schedule', 'deadlines', 'keynote'])(body.resource);
    const singleton = resource === 'deadlines' || resource === 'keynote';
    if (singleton && method !== 'PATCH') throw new HttpError(400, `${resource} supports PATCH only`);
    if (singleton && 'id' in body) throw new HttpError(400, `${resource} does not accept an item id`);
    const id = !singleton && method !== 'POST' ? text(body.id) : undefined;
    const data = method !== 'DELETE' ? object(body.data) : {};

    const result = await db.transaction(async (tx) => {
      // Serialize content writes for this event, including read/validate/update.
      const event = await tx.orm.public.Hackathon.where({ id: hackathonId }).forUpdate().first();
      if (!event) throw new HttpError(404, 'Hackathon not found');

      switch (resource) {
        case 'faq': {
          const items = tx.orm.public.FaqItem.where({ hackathonId, ...(id ? { id } : {}) });
          if (method === 'DELETE') return items.delete();
          const values = parse(data, faqFields);
          if (method === 'PATCH') return items.update(values);
          return tx.orm.public.FaqItem.create({ ...values, hackathonId,
            question: required(values.question, 'question'), answer: required(values.answer, 'answer') });
        }
        case 'track': {
          const items = tx.orm.public.Track.where({ hackathonId, ...(id ? { id } : {}) });
          if (method === 'DELETE') return items.delete();
          const values = parse(data, trackFields);
          if (method === 'PATCH') return items.update(values);
          return tx.orm.public.Track.create({ ...values, hackathonId, name: required(values.name, 'name') });
        }
        case 'sponsor': {
          const items = tx.orm.public.Sponsor.where({ hackathonId, ...(id ? { id } : {}) });
          if (method === 'DELETE') return items.delete();
          const values = parse(data, sponsorFields);
          if (method === 'PATCH') return items.update(values);
          return tx.orm.public.Sponsor.create({ ...values, hackathonId,
            name: required(values.name, 'name'), tier: required(values.tier, 'tier') });
        }
        case 'schedule': {
          const items = tx.orm.public.ScheduleItem.where({ hackathonId, ...(id ? { id } : {}) });
          if (method === 'DELETE') return items.delete();
          const values = parse(data, scheduleFields);
          if (method === 'PATCH') {
            const existing = await items.first();
            if (!existing) throw new HttpError(404, 'Content item not found');
            validateSchedule({ ...existing, ...values });
            return items.update(values);
          }
          const entry = { ...values, hackathonId, title: required(values.title, 'title'),
            startTime: required(values.startTime, 'startTime'), endTime: required(values.endTime, 'endTime') };
          validateSchedule(entry);
          return tx.orm.public.ScheduleItem.create(entry);
        }
        case 'deadlines': {
          const values = parse(data, deadlineFields);
          validateDeadlines({ ...event, ...values });
          return tx.orm.public.Hackathon.where({ id: hackathonId })
            .select('applicationOpenAt', 'priorityDeadline', 'applicationCloseAt', 'lateDeadline', 'rsvpDeadline')
            .update(values);
        }
        case 'keynote':
          return tx.orm.public.Hackathon.where({ id: hackathonId })
            .select('keynoteName', 'keynoteTitle').update(parse(data, keynoteFields));
      }
    });

    if (!result) throw new HttpError(404, 'Content item not found');
    return method === 'DELETE' ? json({ deleted: true }) : json(result, method === 'POST' ? 201 : 200);
  } catch (error) {
    return failure(error);
  }
}

export async function POST(request: Request, context: Context) {
  return mutate(request, context, 'POST');
}

export async function PATCH(request: Request, context: Context) {
  return mutate(request, context, 'PATCH');
}

export async function DELETE(request: Request, context: Context) {
  return mutate(request, context, 'DELETE');
}
