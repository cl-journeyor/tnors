export const withChanges =
    <T>(mutator: (mutable: T) => void) => (original: T) => T;