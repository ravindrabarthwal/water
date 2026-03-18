import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router";

import { AppProviders } from "~/root";
import Home from "~/routes/home";

describe("app", () => {
  test("renders without crashing", () => {
    const markup = renderToStaticMarkup(
      <AppProviders>
        <MemoryRouter>
          <Home />
        </MemoryRouter>
      </AppProviders>,
    );

    expect(markup).toContain("Water frontend is ready.");
  });
});
