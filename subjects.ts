import { type ForcedSubject } from "@casl/ability";

type Model<T, TName extends string> = T & ForcedSubject<TName>;

type SubjectModels<T> = { [K in keyof T]: K extends string ? Model<T[K], K> : never }[keyof T];

type Subjects<T extends Partial<Record<string, Record<string, unknown>>>> = keyof T | SubjectModels<T>;

type StandardObjectShape = {
  org_id?: number;
  marketplace?: string;
};

type SubjectsDefinition = {
  Ad: StandardObjectShape;
  Product: StandardObjectShape;
  PricingPlan: StandardObjectShape;
  ProductAd: StandardObjectShape;
  Category: StandardObjectShape;
  User: StandardObjectShape;
  Org: StandardObjectShape;
  Billing: StandardObjectShape;
};

export type TrellisSubjects = Subjects<SubjectsDefinition>;

export type TrellisSubjectKeys = keyof SubjectsDefinition | "all";
