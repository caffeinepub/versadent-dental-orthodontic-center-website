import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface AppointmentRequest {
    name: string;
    submittedBy?: Principal;
    email: string;
    message: string;
    preferredDate: string;
    phone: string;
    treatmentRequired: string;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createAppointmentRequest(name: string, phone: string, email: string, treatmentRequired: string, preferredDate: string, message: string): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    listAppointmentRequests(): Promise<Array<AppointmentRequest>>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
}
