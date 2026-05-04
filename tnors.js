const withChanges = (mutator) => {
  return (original) => {
    const cloned = structuredClone(original);
    mutator(cloned);
    return cloned;
  };
};