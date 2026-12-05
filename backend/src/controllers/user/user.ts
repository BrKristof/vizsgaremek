export type Role = "student" | "teacher";
export type AccountStatus = "active" | "suspended" | "deleted";
export type ApprovalStatus = "pending" | "approved" | "rejected";

export interface IUserData {
  id: number;
  username: string;
  email: string;
  password_hash: string;
  account_status: AccountStatus;
  email_verified: boolean;
  verification_code?: string | null;
  verification_code_expires?: Date | null;
  bio?: string | null;
  warning_count: number;
  registered_at: Date;
}

export interface ITeacherData extends IUserData {
  approval_status?: ApprovalStatus | null;
}

export interface IUser {
  id: number;
  username: string;
  email: string;
  role: Role;
  account_status: AccountStatus;
  email_verified: boolean;
  bio: string | null;
  warning_count: number;
  registered_at: Date;
  approval_status?: ApprovalStatus; // teachers only
}

export class User implements IUser {
  private _id: number;
  private _role: Role;
  private _username: string;
  private _email: string;
  private _password_hash: string;
  private _account_status: AccountStatus;
  private _email_verified: boolean;
  private _verification_code: string | null;
  private _verification_code_expires: Date | null;
  private _bio: string | null;
  private _warning_count: number;
  private _registered_at: Date;

  constructor(data: IUserData, role: Role) {
    this._id = data.id;
    this._role = role;
    this._username = data.username;
    this._email = data.email;
    this._password_hash = data.password_hash;
    this._account_status = data.account_status ?? "active";
    this._email_verified = Boolean(data.email_verified);
    this._verification_code = data.verification_code ?? null;
    this._verification_code_expires = data.verification_code_expires ?? null;
    this._bio = data.bio ?? null;
    this._warning_count = data.warning_count ?? 0;
    this._registered_at = data.registered_at;
  }

  // Getter only: cannot change after creation.
  public get id(): number {
    return this._id;
  }
  public get role(): Role {
    return this._role;
  }
  public get registered_at(): Date {
    return this._registered_at;
  }

  // Getter + setter
  public get username(): string {
    return this._username;
  }
  public set username(value: string) {
    this._username = value;
  }

  public get email(): string {
    return this._email;
  }
  public set email(value: string) {
    this._email = value;
  }

  public get password_hash(): string {
    return this._password_hash;
  }
  public set password_hash(value: string) {
    this._password_hash = value;
  }

  public get account_status(): AccountStatus {
    return this._account_status;
  }
  public set account_status(value: AccountStatus) {
    this._account_status = value;
  }

  public get email_verified(): boolean {
    return this._email_verified;
  }
  public set email_verified(value: boolean) {
    this._email_verified = value;
  }

  public get verification_code(): string | null {
    return this._verification_code;
  }
  public set verification_code(value: string | null) {
    this._verification_code = value;
  }

  public get verification_code_expires(): Date | null {
    return this._verification_code_expires;
  }
  public set verification_code_expires(value: Date | null) {
    this._verification_code_expires = value;
  }

  public get bio(): string | null {
    return this._bio;
  }
  public set bio(value: string | null) {
    this._bio = value;
  }

  public get warning_count(): number {
    return this._warning_count;
  }
  public set warning_count(value: number) {
    this._warning_count = value;
  }

  public isDeleted(): boolean {
    return this._account_status === "deleted";
  }

  public toJSON(): IUser {
    return {
      id: this._id,
      username: this._username,
      email: this._email,
      role: this._role,
      account_status: this._account_status,
      email_verified: this._email_verified,
      bio: this._bio,
      warning_count: this._warning_count,
      registered_at: this._registered_at,
    };
  }
}

export class Student extends User {
  constructor(data: IUserData) {
    super(data, "student");
  }
}

export class Teacher extends User {
  private _approval_status: ApprovalStatus;

  constructor(data: ITeacherData) {
    super(data, "teacher");
    this._approval_status = data.approval_status ?? "pending";
  }

  public get approval_status(): ApprovalStatus {
    return this._approval_status;
  }
  public set approval_status(value: ApprovalStatus) {
    this._approval_status = value;
  }

  public toJSON(): IUser {
    return {
      ...super.toJSON(),
      approval_status: this._approval_status,
    };
  }
}


export type IUserRow = ITeacherData & { role: Role };

export function rowToUser(row: IUserRow): User {
  return row.role === "teacher" ? new Teacher(row) : new Student(row);
}
