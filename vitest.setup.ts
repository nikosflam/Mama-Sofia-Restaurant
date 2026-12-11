import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// Vitest has no globals here, so Testing Library can't register this itself.
// Without it, the DOM from one test is still there in the next one.
afterEach(cleanup);
