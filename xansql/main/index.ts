import Xansql from "xansql";
import config from "./config";
import UserSchema from "./schemas/UserSchema";
import OrganizationSchema from "./schemas/OrganizationSchema";
import BranchSchema from "./schemas/BranchSchema";
import UserOrganizationSchema from "./schemas/UserOrganizationSchema";
import UserInvitationSchema from "./schemas/UserInvitationSchema";
import UserSessionSchema from "./schemas/UserSessionSchema";
import AuthTokenSchema from "./schemas/AuthTokenSchema";
import SubscriptionSchema from "./schemas/SubscriptionSchema";
import AuditLogSchema from "./schemas/AuditLogSchema";
import SocialAccountSchema from "./schemas/SocialAccountSchema";
import UserProfileSchema from "./schemas/UserProfileSchema";

const db = new Xansql(config);

export const UserModel = db.model(UserSchema);
export const OrganizationModel = db.model(OrganizationSchema);
export const BranchModel = db.model(BranchSchema);
export const UserOrganizationModel = db.model(UserOrganizationSchema);
export const UserInvitationModel = db.model(UserInvitationSchema);
export const UserSessionModel = db.model(UserSessionSchema);
export const AuthTokenModel = db.model(AuthTokenSchema);
export const SubscriptionModel = db.model(SubscriptionSchema);
export const AuditLogModel = db.model(AuditLogSchema);
export const SocialAccountModel = db.model(SocialAccountSchema);
export const UserProfileModel = db.model(UserProfileSchema);

export default db;
