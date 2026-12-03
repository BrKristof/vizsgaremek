export type Szerep = "diak" | "tanar";
export type FiokAllapot = "aktiv" | "felfuggesztett" | "torolt";
export type JovahagyasiAllapot = "varakozik" | "jovahagyva" | "elutasitva";

// A diaknal es tanarnal kozos mezok (szerep nelkul, mert azt a Diak / Tanar konstruktor adja meg).
export interface IUserAdatok {
  id: number;
  felhasznalonev: string;
  email: string;
  jelszoHash: string;
  fiokAllapot: FiokAllapot;
  emailMegerositve: boolean;
  megerositoKod?: string | null;
  megerositoKodLejarat?: Date | null;
  bemutatkozas?: string | null;
  figyelmeztetesSzamlalo: number;
  regisztracioIdopontja: Date;
}

export interface ITanarAdatok extends IUserAdatok {
  jovahagyasiAllapot?: JovahagyasiAllapot;
}

// A felhasznalo nyilvanos adatai: ezt kapja meg a frontend (toJSON).
// Nincs benne jelszoHash, megerositoKod es megerositoKodLejarat.
export interface IUser {
  id: number;
  felhasznalonev: string;
  email: string;
  szerep: Szerep;
  fiokAllapot: FiokAllapot;
  emailMegerositve: boolean;
  bemutatkozas: string | null;
  figyelmeztetesSzamlalo: number;
  regisztracioIdopontja: Date;
  jovahagyasiAllapot?: JovahagyasiAllapot; // csak tanarnal
}

export class User implements IUser {
  private _id: number;
  private _szerep: Szerep;
  private _felhasznalonev: string;
  private _email: string;
  private _jelszoHash: string;
  private _fiokAllapot: FiokAllapot;
  private _emailMegerositve: boolean;
  private _megerositoKod: string | null;
  private _megerositoKodLejarat: Date | null;
  private _bemutatkozas: string | null;
  private _figyelmeztetesSzamlalo: number;
  private _regisztracioIdopontja: Date;

  constructor(data: IUserAdatok, szerep: Szerep) {
    this._id = data.id;
    this._szerep = szerep;
    this._felhasznalonev = data.felhasznalonev;
    this._email = data.email;
    this._jelszoHash = data.jelszoHash;
    this._fiokAllapot = data.fiokAllapot ?? "aktiv";
    this._emailMegerositve = data.emailMegerositve;
    this._megerositoKod = data.megerositoKod ?? null;
    this._megerositoKodLejarat = data.megerositoKodLejarat ?? null;
    this._bemutatkozas = data.bemutatkozas ?? null;
    this._figyelmeztetesSzamlalo = data.figyelmeztetesSzamlalo ?? 0;
    this._regisztracioIdopontja = data.regisztracioIdopontja;
  }

  // Csak getter: letrehozas utan nem valtozhat.
  public get id(): number {return this._id;}
  public get szerep(): Szerep {return this._szerep;}
  public get regisztracioIdopontja(): Date {return this._regisztracioIdopontja;}

  // Getter + setter
  public get felhasznalonev(): string {return this._felhasznalonev;}
  public set felhasznalonev(value: string) {this._felhasznalonev = value;}

  public get email(): string {return this._email;}
  public set email(value: string) {this._email = value;}

  public get jelszoHash(): string {return this._jelszoHash;}
  public set jelszoHash(value: string) {this._jelszoHash = value;}

  public get fiokAllapot(): FiokAllapot {return this._fiokAllapot;}
  public set fiokAllapot(value: FiokAllapot) {this._fiokAllapot = value;}

  public get emailMegerositve(): boolean {return this._emailMegerositve;}
  public set emailMegerositve(value: boolean) {this._emailMegerositve = value;}

  public get megerositoKod(): string | null {return this._megerositoKod;}
  public set megerositoKod(value: string | null) {this._megerositoKod = value;}

  public get megerositoKodLejarat(): Date | null {return this._megerositoKodLejarat;}
  public set megerositoKodLejarat(value: Date | null) {this._megerositoKodLejarat = value;}

  public get bemutatkozas(): string | null {return this._bemutatkozas;}
  public set bemutatkozas(value: string | null) {this._bemutatkozas = value;}

  public get figyelmeztetesSzamlalo(): number {return this._figyelmeztetesSzamlalo;}
  public set figyelmeztetesSzamlalo(value: number) {this._figyelmeztetesSzamlalo = value;}

  public torolt(): boolean {
    return this._fiokAllapot === "torolt";
  }

  public toJSON(): IUser {
    return {
      id: this._id,
      felhasznalonev: this._felhasznalonev,
      email: this._email,
      szerep: this._szerep,
      fiokAllapot: this._fiokAllapot,
      emailMegerositve: this._emailMegerositve,
      bemutatkozas: this._bemutatkozas,
      figyelmeztetesSzamlalo: this._figyelmeztetesSzamlalo,
      regisztracioIdopontja: this._regisztracioIdopontja,
    };
  }
}

export class Diak extends User {
  constructor(data: IUserAdatok) {
    super(data, "diak");
  }
}

export class Tanar extends User {
  private _jovahagyasiAllapot: JovahagyasiAllapot;

  constructor(data: ITanarAdatok) {
    super(data, "tanar");
    this._jovahagyasiAllapot = data.jovahagyasiAllapot ?? "varakozik";
  }

  public get jovahagyasiAllapot(): JovahagyasiAllapot {
    return this._jovahagyasiAllapot;
  }
  public set jovahagyasiAllapot(value: JovahagyasiAllapot) {
    this._jovahagyasiAllapot = value;
  }

  public toJSON(): IUser {
    return {
      ...super.toJSON(),
      jovahagyasiAllapot: this._jovahagyasiAllapot,
    };
  }
}


