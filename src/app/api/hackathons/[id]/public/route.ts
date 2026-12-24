// Public landing-page content. Saved organizer changes are immediately public.
import { db } from '../../../../../../prisma/db';

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Context) {
  try {
    const { id } = await params;
    const event = await db.orm.public.Hackathon.where({ id })
      .select(
        'id', 'slug', 'name', 'startTime', 'endTime',
        'applicationOpenAt', 'priorityDeadline', 'applicationCloseAt',
        'lateDeadline', 'rsvpDeadline', 'keynoteName', 'keynoteTitle',
      )
      .include('faqs', (items) => items
        .select('id', 'question', 'answer', 'category', 'sortOrder')
        .orderBy([(item) => item.sortOrder.asc(), (item) => item.id.asc()]))
      .include('tracks', (items) => items
        .select('id', 'name', 'description', 'prizeInfo', 'sortOrder')
        .orderBy([(item) => item.sortOrder.asc(), (item) => item.id.asc()]))
      .include('sponsors', (items) => items
        .select('id', 'name', 'tier', 'websiteUrl', 'logoUrl', 'sortOrder')
        .orderBy([(item) => item.tier.asc(), (item) => item.sortOrder.asc(), (item) => item.id.asc()]))
      .include('scheduleItems', (items) => items
        .select('id', 'title', 'description', 'location', 'startTime', 'endTime', 'tags')
        .orderBy([(item) => item.startTime.asc(), (item) => item.id.asc()]))
      .first();

    if (!event) {
      return Response.json({ error: 'Hackathon not found' }, { status: 404, headers: { 'Cache-Control': 'no-store' } });
    }

    const { keynoteName, keynoteTitle, ...content } = event;
    return Response.json({
      ...content,
      keynote: keynoteName === null && keynoteTitle === null
        ? null
        : { name: keynoteName, title: keynoteTitle },
    }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return Response.json({ error: 'Unable to load hackathon content' }, {
      status: 500, headers: { 'Cache-Control': 'no-store' },
    });
  }
}
