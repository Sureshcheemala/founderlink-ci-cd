// Reject malformed responses before they reach list-rendering components.
export const requireList = (response) => {
  if (!response || !Array.isArray(response.data)) {
    throw new Error("Expected a JSON array from the API");
  }
  return response;
};
