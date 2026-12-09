import { afterEach, describe, expect, test, vi } from "vitest";
import { waitFor } from "@testing-library/react";

afterEach(() => {
  vi.resetModules();
  vi.restoreAllMocks();
  document.body.innerHTML = "";
});

describe("main", () => {
  test("registra el error de arranque en consola y muestra un mensaje", async () => {
    const error = new Error("Error de prueba");
    const root = document.createElement("div");
    root.id = "root";
    document.body.appendChild(root);

    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    vi.doMock("./mocks/browser", () => ({
      worker: { start: vi.fn().mockRejectedValue(error) },
    }));

    await import("./main.jsx");

    await waitFor(() => {
      expect(consoleError).toHaveBeenCalledWith(
        "Error al iniciar la aplicación:",
        error
      );
      expect(root.textContent).toBe(
        "No se pudo iniciar la aplicación. Revisa la consola del navegador."
      );
    });
  });
});
