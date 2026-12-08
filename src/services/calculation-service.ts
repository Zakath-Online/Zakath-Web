import {
  REGISTERED_METHODOLOGIES,
  calculateZakat,
  findMethodology,
  summariseBreakdown,
  type CalculationInput,
  type CalculationResult,
  type CategorySummary,
  type MethodologyConfig,
} from '@zakath-online/engine';

export interface CalculationRequest {
  input: CalculationInput;
  /** Identifier of a registered methodology. Omitted means none selected. */
  methodologyId?: string;
}

export interface CalculationResponse {
  result: CalculationResult;
  summaries: CategorySummary[];
}

/**
 * The only way the web app performs calculations. Components depend on this interface,
 * never on the engine directly, so the implementation can later move to an API
 * (a future Zakath-API service) without UI changes. The frontend must not duplicate calculation logic.
 */
export interface CalculationService {
  listMethodologies(): readonly Pick<MethodologyConfig, 'id' | 'version' | 'title' | 'status'>[];
  calculate(request: CalculationRequest): Promise<CalculationResponse>;
}

/** In-browser implementation backed by Zakath-Engine. Inputs never leave the device. */
export const engineCalculationService: CalculationService = {
  listMethodologies() {
    return REGISTERED_METHODOLOGIES.map(({ id, version, title, status }) => ({
      id,
      version,
      title,
      status,
    }));
  },
  calculate(request) {
    const methodology = request.methodologyId
      ? (findMethodology(request.methodologyId) ?? null)
      : null;
    const result = calculateZakat(request.input, methodology);
    return Promise.resolve({ result, summaries: summariseBreakdown(result.breakdown) });
  },
};
