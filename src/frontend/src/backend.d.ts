import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactSubmission {
    enquiryType: string;
    name: string;
    email: string;
    message: string;
    timestamp: bigint;
}
export interface backendInterface {
    getAllSubmissions(): Promise<Array<ContactSubmission>>;
    getSubmissionCount(): Promise<bigint>;
    submitContactForm(name: string, email: string, enquiryType: string, message: string): Promise<void>;
}
