/** Employee payload used across kiosk flow (from get-employee API). */
export interface KioskEmployee {
  id: string;
  full_name: string;
  company_id: string;
  face_consent: boolean;
  has_face_descriptor: boolean;
  face_registered: boolean;
  /** True when face must be re-scanned after model change. */
  needs_reenrollment: boolean;
}

export interface TabletConfig {
  tablet_token: string;
  company_id: string;
  company_name: string;
  company_logo_url: string | null;
  location_name: string;
}

export type AttendanceActionType =
  | "clock_in"
  | "clock_out"
  | "break_start"
  | "break_end";

export type LeaveType = "paid_leave" | "unpaid_leave";

export type RootStackParamList = {
  Setup: undefined;
  Idle: undefined;
  /** faceUnavailable: came from face service failure → PIN is the verifier. */
  Pin: { faceUnavailable?: boolean } | undefined;
  Consent: { employee: KioskEmployee; pinVerifyToken?: string };
  FaceRegister: { employee: KioskEmployee; pinVerifyToken?: string };
  FaceScan: { employee: KioskEmployee };
  Action: {
    employee: KioskEmployee;
    matchScore?: number;
    faceVerifyToken?: string;
    pinVerifyToken?: string;
  };
  LeaveRequest: { employee: KioskEmployee };
  Success: {
    employee: KioskEmployee;
    actionType: AttendanceActionType;
    timestamp: string;
  };
  LeaveSuccess: {
    employee: KioskEmployee;
    leaveType: LeaveType;
  };
};
