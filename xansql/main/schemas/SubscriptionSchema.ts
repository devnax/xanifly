import { Model, XQL } from "xansql";
import OrganizationSchema from "./OrganizationSchema";

class SubscriptionSchema extends Model {
  table = "subscriptions";
  schema = {
    id: XQL.id(),
    organization: XQL.one(OrganizationSchema).onDelete("CASCADE").unique(),
    plan: XQL.enum(["free", "starter", "pro", "enterprise"] as const)
      .default("free")
      .index(),
    status: XQL.status(["trialing", "active", "past_due", "canceled"] as const)
      .default("trialing")
      .index(),
    billingCycle: XQL.enum(["monthly", "yearly"] as const).default("monthly"),
    maxBranches: XQL.number().int().min(1).default(1),
    maxUsers: XQL.number().int().min(1).default(5),
    providerCustomerId: XQL.string(191).nullable().index(),
    providerSubscriptionId: XQL.string(191).nullable().index(),
    trialEndsAt: XQL.date().nullable(),
    currentPeriodStart: XQL.date().nullable(),
    currentPeriodEnd: XQL.date().nullable(),
    canceledAt: XQL.date().nullable(),
    createdAt: XQL.createdAt(),
    updatedAt: XQL.updatedAt(),
  };
}

export default SubscriptionSchema;
