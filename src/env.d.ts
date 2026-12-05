/** Variables set in next.config.ts. */
declare namespace NodeJS {
  interface ProcessEnv {
    /** "/kautuk-jain-resume.pdf" once that file is in public/, otherwise "". */
    readonly NEXT_PUBLIC_RESUME_URL?: string;
  }
}
