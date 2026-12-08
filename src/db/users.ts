import { eq } from 'drizzle-orm';
import { db } from './index.ts';
import { users } from './schema.ts';

export interface UserProfileInput {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  customerMarket: 'domestic' | 'international';
  senderCountry?: string | null;
}

export async function getOrCreateUser(
  uid: string,
  email: string,
  displayName?: string | null
) {
  try {
    const safeEmail = email.trim() || `${uid}@users.pakflowers.pk`;
    const result = await db
      .insert(users)
      .values({
        uid,
        email: safeEmail,
        fullName: displayName?.trim() || null,
      })
      .onConflictDoUpdate({
        target: users.uid,
        set: {
          email: safeEmail,
          updatedAt: new Date(),
        },
      })
      .returning();

    return result[0];
  } catch (error) {
    console.error('Failed to get or create user:', error);
    throw new Error('Unable to access customer account right now.', {
      cause: error,
    });
  }
}

export async function getUserByUid(uid: string) {
  try {
    const rows = await db
      .select()
      .from(users)
      .where(eq(users.uid, uid))
      .limit(1);
    return rows[0] ?? null;
  } catch (error) {
    console.error('Failed to fetch user by UID:', error);
    throw new Error('Unable to load customer profile right now.', {
      cause: error,
    });
  }
}

export async function upsertUserProfile(
  uid: string,
  tokenEmail: string,
  input: UserProfileInput
) {
  try {
    const resolvedEmail =
      input.email.trim() || tokenEmail.trim() || `${uid}@users.pakflowers.pk`;
    const now = new Date();

    const result = await db
      .insert(users)
      .values({
        uid,
        email: resolvedEmail,
        fullName: input.fullName.trim(),
        phone: input.phone.trim(),
        city: input.city.trim(),
        customerMarket: input.customerMarket,
        senderCountry:
          input.customerMarket === 'international'
            ? input.senderCountry?.trim() || null
            : null,
        updatedAt: now,
      })
      .onConflictDoUpdate({
        target: users.uid,
        set: {
          email: resolvedEmail,
          fullName: input.fullName.trim(),
          phone: input.phone.trim(),
          city: input.city.trim(),
          customerMarket: input.customerMarket,
          senderCountry:
            input.customerMarket === 'international'
              ? input.senderCountry?.trim() || null
              : null,
          updatedAt: now,
        },
      })
      .returning();

    return result[0];
  } catch (error) {
    console.error('Failed to save user profile:', error);
    throw new Error('Unable to save customer profile right now.', {
      cause: error,
    });
  }
}
