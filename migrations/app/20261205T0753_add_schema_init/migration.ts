#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/22e3ba45c861186bab69588e20384e094fcf5c91c3e3f3b283b1106936f91b63/contract';
import endContract from '../../snapshots/22e3ba45c861186bab69588e20384e094fcf5c91c3e3f3b283b1106936f91b63/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  fn,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'ApplicationReview',
        columns: [
          col('applicationId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('notesInternal', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('recommendation', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('reviewerId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('score', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'ApplicationReview_recommendation_check_f1e539ab',
            sql`"recommendation" IN ('STRONG_ACCEPT', 'ACCEPT', 'WAITLIST', 'REJECT')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'FaqItem',
        columns: [
          col('answer', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('category', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('hackathonId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('question', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('sortOrder', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'File',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('fileName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('fileSize', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('mimeType', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('storageKey', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('uploadedById', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Hackathon',
        columns: [
          col('applicationCloseAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('applicationOpenAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('endTime', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('keynoteImageId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('keynoteName', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('keynoteTitle', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('lateDeadline', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('maxCapacity', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('nextWalkInNumber', 'int4', {
            notNull: true,
            default: lit(1),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('priorityDeadline', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('questionsJson', 'json', { codecRef: { codecId: 'pg/json@1' } }),
          col('rsvpDeadline', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('slug', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('startTime', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('walkInEnabled', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'HackathonItem',
        columns: [
          col('allowedMealGroups', 'text[]', {
            notNull: true,
            default: lit([]),
            codecRef: { codecId: 'pg/text@1', many: true },
          }),
          col('category', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('endsAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('hackathonId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isActive', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('maxPerHacker', 'int4', {
            notNull: true,
            default: lit(1),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('startsAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'HackathonItem_allowedMealGroups_check_db62b227',
            sql`array_remove("allowedMealGroups", NULL) <@ '{"EARTH_1","EARTH_2","EARTH_3","EARTH_4","STAFF_VIP"}'`,
          ),
          checkExpression(
            'HackathonItem_allowedMealGroups_elem_not_null_7e2864b1',
            sql`array_position("allowedMealGroups", NULL) IS NULL`,
          ),
          checkExpression(
            'HackathonItem_category_check_cb75b7e9',
            sql`"category" IN ('MEAL', 'DRINK', 'SNACK', 'SWAG')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'HackathonItemScan',
        columns: [
          col('applicationId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('itemId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('overrideGroup', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('scannedAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('scannedById', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'HackerApplication',
        columns: [
          col('agreedToTerms', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('answersJson', 'json', { codecRef: { codecId: 'pg/json@1' } }),
          col('confirmedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('decidedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('decidedById', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('dietaryNotes', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('dietaryRestrictions', 'text[]', {
            notNull: true,
            default: lit([]),
            codecRef: { codecId: 'pg/text@1', many: true },
          }),
          col('emergencyContactName', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('emergencyContactPhone', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('gender', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('githubUrl', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('graduationYear', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('hackathonId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isOver18', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('levelOfStudy', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('linkedinUrl', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('lookingForJobs', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('major', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('mealGroup', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('portfolioUrl', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('qrToken', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('race', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('resumeFileId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('school', 'text', {
            default: lit('The University of Texas at Dallas'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('shirtSize', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('DRAFT'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('submissionWave', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('submittedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('year', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'HackerApplication_dietaryRestrictions_elem_not_null_e1552dd7',
            sql`array_position("dietaryRestrictions", NULL) IS NULL`,
          ),
          checkExpression(
            'HackerApplication_mealGroup_check_dfd39f30',
            sql`"mealGroup" IN ('EARTH_1', 'EARTH_2', 'EARTH_3', 'EARTH_4', 'STAFF_VIP')`,
          ),
          checkExpression(
            'HackerApplication_shirtSize_check_db23236c',
            sql`"shirtSize" IN ('XS', 'S', 'M', 'L', 'XL', 'XXL')`,
          ),
          checkExpression(
            'HackerApplication_status_check_c98f6964',
            sql`"status" IN ('DRAFT', 'SUBMITTED', 'UNDER_REVIEW', 'ACCEPTED', 'CONFIRMED', 'DECLINED', 'REJECTED', 'CHECKED_IN')`,
          ),
          checkExpression(
            'HackerApplication_submissionWave_check_2f9bf17c',
            sql`"submissionWave" IN ('PRIORITY', 'NORMAL', 'LATE')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'HackerCheckIn',
        columns: [
          col('applicationId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('checkedInAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('checkedInById', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isWalkIn', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('method', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('notes', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('previousAppStatus', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('qrTokenScanned', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'HackerCheckIn_method_check_2bf0c93f',
            sql`"method" IN ('QR_SCAN', 'MANUAL_LIST')`,
          ),
          checkExpression(
            'HackerCheckIn_previousAppStatus_check_c6412f66',
            sql`"previousAppStatus" IN ('DRAFT', 'SUBMITTED', 'UNDER_REVIEW', 'ACCEPTED', 'CONFIRMED', 'DECLINED', 'REJECTED', 'CHECKED_IN')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'OrgHistorySnapshot',
        columns: [
          col('applicationId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('eventsAttendedCount', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('hadActiveMembership', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('heldPriorMembership', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('matchStatus', 'text', {
            notNull: true,
            default: lit('UNMATCHED'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('matchedBy', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('matchedValue', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('orgPortalProfileId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('orgPortalUserId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('priorMemberships', 'text[]', {
            notNull: true,
            default: lit([]),
            codecRef: { codecId: 'pg/text@1', many: true },
          }),
          col('priorityScore', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('syncedAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('totalAttendedCount', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('workshopsAttendedCount', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'OrgHistorySnapshot_matchStatus_check_98911cee',
            sql`"matchStatus" IN ('MATCHED', 'UNMATCHED')`,
          ),
          checkExpression(
            'OrgHistorySnapshot_matchedBy_check_85e39043',
            sql`"matchedBy" IN ('UTD_NET_ID', 'UTD_EMAIL')`,
          ),
          checkExpression(
            'OrgHistorySnapshot_priorMemberships_check_45264975',
            sql`array_remove("priorMemberships", NULL) <@ '{"AIM_MENTOR","AIM_MENTEE","AI_ACADEMY","INNOVATION_LABS"}'`,
          ),
          checkExpression(
            'OrgHistorySnapshot_priorMemberships_elem_not_null_8e3956aa',
            sql`array_position("priorMemberships", NULL) IS NULL`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'ScheduleItem',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('endTime', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('hackathonId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('location', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('startTime', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('tags', 'text[]', {
            notNull: true,
            default: lit([]),
            codecRef: { codecId: 'pg/text@1', many: true },
          }),
          col('title', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'ScheduleItem_tags_check_bd6431c7',
            sql`array_remove("tags", NULL) <@ '{"FOOD","MANDATORY","SIDE_QUEST","WORKSHOP"}'`,
          ),
          checkExpression(
            'ScheduleItem_tags_elem_not_null_aecbe9e2',
            sql`array_position("tags", NULL) IS NULL`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'Sponsor',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('hackathonId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('logoFileId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('logoUrl', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('sortOrder', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('tier', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('websiteUrl', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'Sponsor_tier_check_fd7e3871',
            sql`"tier" IN ('TITLE', 'PLATINUM', 'GOLD', 'SILVER', 'BRONZE', 'DONORS')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'Track',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('hackathonId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('prizeInfo', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('sortOrder', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'User',
        columns: [
          col('clerkId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('discordTag', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('firstName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('lastName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('phoneNumber', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('role', 'text', {
            notNull: true,
            default: lit('HACKER'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('utdEmail', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('utdNetId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'User_role_check_3049a7c2',
            sql`"role" IN ('HACKER', 'VOLUNTEER', 'ORGANIZER', 'ADMIN')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'WalkInQueueEntry',
        columns: [
          col('admittedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('applicationId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('calledAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('calledById', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('expiresAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('hackathonId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('notes', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('queueNumber', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('queuedAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('status', 'text', {
            notNull: true,
            default: lit('WAITING'),
            codecRef: { codecId: 'pg/text@1' },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'WalkInQueueEntry_status_check_6174c317',
            sql`"status" IN ('WAITING', 'CALLED', 'ADMITTED', 'SKIPPED', 'EXPIRED', 'CANCELLED')`,
          ),
        ],
      }),
      this.addUnique({
        schema: 'public',
        table: 'ApplicationReview',
        constraint: 'ApplicationReview_applicationId_reviewerId_key',
        columns: ['applicationId', 'reviewerId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Hackathon',
        constraint: 'Hackathon_slug_key',
        columns: ['slug'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'HackathonItem',
        constraint: 'HackathonItem_hackathonId_name_key',
        columns: ['hackathonId', 'name'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'HackerApplication',
        constraint: 'HackerApplication_hackathonId_userId_key',
        columns: ['hackathonId', 'userId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'HackerApplication',
        constraint: 'HackerApplication_qrToken_key',
        columns: ['qrToken'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'HackerCheckIn',
        constraint: 'HackerCheckIn_applicationId_key',
        columns: ['applicationId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'OrgHistorySnapshot',
        constraint: 'OrgHistorySnapshot_applicationId_key',
        columns: ['applicationId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'User',
        constraint: 'User_clerkId_key',
        columns: ['clerkId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'User',
        constraint: 'User_email_key',
        columns: ['email'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'WalkInQueueEntry',
        constraint: 'WalkInQueueEntry_applicationId_key',
        columns: ['applicationId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'WalkInQueueEntry',
        constraint: 'WalkInQueueEntry_hackathonId_queueNumber_key',
        columns: ['hackathonId', 'queueNumber'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ApplicationReview',
        index: 'ApplicationReview_applicationId_idx_8158f91a',
        columns: ['applicationId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ApplicationReview',
        index: 'ApplicationReview_reviewerId_idx_25a27b4e',
        columns: ['reviewerId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'FaqItem',
        index: 'FaqItem_hackathonId_idx_149f642a',
        columns: ['hackathonId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'FaqItem',
        index: 'FaqItem_hackathonId_sortOrder_idx_a136a928',
        columns: ['hackathonId', 'sortOrder'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'File',
        index: 'File_uploadedById_idx_b92fad21',
        columns: ['uploadedById'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Hackathon',
        index: 'Hackathon_keynoteImageId_idx_51b5b773',
        columns: ['keynoteImageId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'HackathonItem',
        index: 'HackathonItem_hackathonId_idx_149f642a',
        columns: ['hackathonId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'HackathonItemScan',
        index: 'HackathonItemScan_applicationId_idx_8158f91a',
        columns: ['applicationId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'HackathonItemScan',
        index: 'HackathonItemScan_applicationId_itemId_idx_de7c6b69',
        columns: ['applicationId', 'itemId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'HackathonItemScan',
        index: 'HackathonItemScan_itemId_idx_41357140',
        columns: ['itemId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'HackathonItemScan',
        index: 'HackathonItemScan_scannedAt_idx_ab4989d7',
        columns: ['scannedAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'HackathonItemScan',
        index: 'HackathonItemScan_scannedById_idx_a8ba7e98',
        columns: ['scannedById'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'HackerApplication',
        index: 'HackerApplication_decidedById_idx_8194d55f',
        columns: ['decidedById'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'HackerApplication',
        index: 'HackerApplication_hackathonId_idx_149f642a',
        columns: ['hackathonId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'HackerApplication',
        index: 'HackerApplication_hackathonId_status_idx_04ad0ba1',
        columns: ['hackathonId', 'status'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'HackerApplication',
        index: 'HackerApplication_hackathonId_submissionWave_idx_c6abd198',
        columns: ['hackathonId', 'submissionWave'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'HackerApplication',
        index: 'HackerApplication_resumeFileId_idx_41efc0c9',
        columns: ['resumeFileId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'HackerApplication',
        index: 'HackerApplication_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'HackerCheckIn',
        index: 'HackerCheckIn_checkedInAt_idx_7792c78f',
        columns: ['checkedInAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'HackerCheckIn',
        index: 'HackerCheckIn_checkedInById_idx_eaacafcf',
        columns: ['checkedInById'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'OrgHistorySnapshot',
        index: 'OrgHistorySnapshot_matchStatus_priorityScore_idx_689098ec',
        columns: ['matchStatus', 'priorityScore'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'OrgHistorySnapshot',
        index: 'OrgHistorySnapshot_matchedValue_idx_7316cce7',
        columns: ['matchedValue'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ScheduleItem',
        index: 'ScheduleItem_hackathonId_idx_149f642a',
        columns: ['hackathonId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ScheduleItem',
        index: 'ScheduleItem_hackathonId_startTime_idx_389207ee',
        columns: ['hackathonId', 'startTime'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Sponsor',
        index: 'Sponsor_hackathonId_idx_149f642a',
        columns: ['hackathonId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Sponsor',
        index: 'Sponsor_hackathonId_tier_sortOrder_idx_89622a10',
        columns: ['hackathonId', 'tier', 'sortOrder'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Sponsor',
        index: 'Sponsor_logoFileId_idx_9cdab02a',
        columns: ['logoFileId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Track',
        index: 'Track_hackathonId_idx_149f642a',
        columns: ['hackathonId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Track',
        index: 'Track_hackathonId_sortOrder_idx_a136a928',
        columns: ['hackathonId', 'sortOrder'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'User',
        index: 'User_utdEmail_idx_d2eb3d0e',
        columns: ['utdEmail'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'User',
        index: 'User_utdNetId_idx_29fc46f4',
        columns: ['utdNetId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'WalkInQueueEntry',
        index: 'WalkInQueueEntry_calledById_idx_2d31495e',
        columns: ['calledById'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'WalkInQueueEntry',
        index: 'WalkInQueueEntry_hackathonId_idx_149f642a',
        columns: ['hackathonId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'WalkInQueueEntry',
        index: 'WalkInQueueEntry_hackathonId_status_queueNumber_idx_39aff919',
        columns: ['hackathonId', 'status', 'queueNumber'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ApplicationReview',
        foreignKey: {
          name: 'ApplicationReview_applicationId_fkey',
          columns: ['applicationId'],
          references: { schema: 'public', table: 'HackerApplication', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ApplicationReview',
        foreignKey: {
          name: 'ApplicationReview_reviewerId_fkey',
          columns: ['reviewerId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'setNull',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'FaqItem',
        foreignKey: {
          name: 'FaqItem_hackathonId_fkey',
          columns: ['hackathonId'],
          references: { schema: 'public', table: 'Hackathon', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'File',
        foreignKey: {
          name: 'File_uploadedById_fkey',
          columns: ['uploadedById'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'setNull',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Hackathon',
        foreignKey: {
          name: 'Hackathon_keynoteImageId_fkey',
          columns: ['keynoteImageId'],
          references: { schema: 'public', table: 'File', columns: ['id'] },
          onDelete: 'setNull',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'HackathonItem',
        foreignKey: {
          name: 'HackathonItem_hackathonId_fkey',
          columns: ['hackathonId'],
          references: { schema: 'public', table: 'Hackathon', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'HackathonItemScan',
        foreignKey: {
          name: 'HackathonItemScan_applicationId_fkey',
          columns: ['applicationId'],
          references: { schema: 'public', table: 'HackerApplication', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'HackathonItemScan',
        foreignKey: {
          name: 'HackathonItemScan_itemId_fkey',
          columns: ['itemId'],
          references: { schema: 'public', table: 'HackathonItem', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'HackathonItemScan',
        foreignKey: {
          name: 'HackathonItemScan_scannedById_fkey',
          columns: ['scannedById'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'HackerApplication',
        foreignKey: {
          name: 'HackerApplication_decidedById_fkey',
          columns: ['decidedById'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'setNull',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'HackerApplication',
        foreignKey: {
          name: 'HackerApplication_hackathonId_fkey',
          columns: ['hackathonId'],
          references: { schema: 'public', table: 'Hackathon', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'HackerApplication',
        foreignKey: {
          name: 'HackerApplication_resumeFileId_fkey',
          columns: ['resumeFileId'],
          references: { schema: 'public', table: 'File', columns: ['id'] },
          onDelete: 'setNull',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'HackerApplication',
        foreignKey: {
          name: 'HackerApplication_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'HackerCheckIn',
        foreignKey: {
          name: 'HackerCheckIn_checkedInById_fkey',
          columns: ['checkedInById'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'HackerCheckIn',
        foreignKey: {
          name: 'HackerCheckIn_applicationId_fkey',
          columns: ['applicationId'],
          references: { schema: 'public', table: 'HackerApplication', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'OrgHistorySnapshot',
        foreignKey: {
          name: 'OrgHistorySnapshot_applicationId_fkey',
          columns: ['applicationId'],
          references: { schema: 'public', table: 'HackerApplication', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ScheduleItem',
        foreignKey: {
          name: 'ScheduleItem_hackathonId_fkey',
          columns: ['hackathonId'],
          references: { schema: 'public', table: 'Hackathon', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Sponsor',
        foreignKey: {
          name: 'Sponsor_hackathonId_fkey',
          columns: ['hackathonId'],
          references: { schema: 'public', table: 'Hackathon', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Sponsor',
        foreignKey: {
          name: 'Sponsor_logoFileId_fkey',
          columns: ['logoFileId'],
          references: { schema: 'public', table: 'File', columns: ['id'] },
          onDelete: 'setNull',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Track',
        foreignKey: {
          name: 'Track_hackathonId_fkey',
          columns: ['hackathonId'],
          references: { schema: 'public', table: 'Hackathon', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'WalkInQueueEntry',
        foreignKey: {
          name: 'WalkInQueueEntry_calledById_fkey',
          columns: ['calledById'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'setNull',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'WalkInQueueEntry',
        foreignKey: {
          name: 'WalkInQueueEntry_hackathonId_fkey',
          columns: ['hackathonId'],
          references: { schema: 'public', table: 'Hackathon', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'WalkInQueueEntry',
        foreignKey: {
          name: 'WalkInQueueEntry_applicationId_fkey',
          columns: ['applicationId'],
          references: { schema: 'public', table: 'HackerApplication', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
