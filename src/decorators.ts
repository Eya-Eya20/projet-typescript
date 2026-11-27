/**
 * Legacy TypeScript method decorator.
 * Enable "experimentalDecorators": true in tsconfig.json.
 */
export function Log(
  target: object,
  propertyKey: string | symbol,
  descriptor: PropertyDescriptor
): void {
  const originalMethod = descriptor.value as (
    ...args: unknown[]
  ) => unknown;

  descriptor.value = function (
    this: unknown,
    ...args: unknown[]
  ): unknown {
    console.log(`[CALL] ${String(propertyKey)}`, args);

    try {
      const result = originalMethod.apply(this, args);
      console.log(`[RETURN] ${String(propertyKey)}`, result);
      return result;
    } catch (error: unknown) {
      console.error(`[ERROR] ${String(propertyKey)}`, error);
      throw error;
    }
  };
}

export function MeasureTime(
  target: object,
  propertyKey: string | symbol,
  descriptor: PropertyDescriptor
): void {
  const originalMethod = descriptor.value as (
    ...args: unknown[]
  ) => unknown;

  descriptor.value = function (
    this: unknown,
    ...args: unknown[]
  ): unknown {
    const start = Date.now();

    try {
      return originalMethod.apply(this, args);
    } finally {
      console.log(
        `[TIME] ${String(propertyKey)}: ${Date.now() - start} ms`
      );
    }
  };
}

// Exercice 4 : Décorateur de validation de la puissance d'un sort
export function ValidateSpellPower(
  target: object,
  propertyKey: string | symbol,
  descriptor: PropertyDescriptor
): void {
  const originalMethod = descriptor.value as (...args: unknown[]) => unknown;

  descriptor.value = function (this: unknown, ...args: unknown[]): unknown {
    const spell = args[0] as { power?: number; name?: string };
    if (spell && typeof spell.power === "number" && spell.power < 0) {
      throw new Error(`La puissance du sort '${spell.name ?? "inconnu"}' ne peut pas être négative !`);
    }
    return originalMethod.apply(this, args);
  };
}

// Exercice 5 : Décorateur de mise en cache (Cache)
export function Cache(
  target: object,
  propertyKey: string | symbol,
  descriptor: PropertyDescriptor
): void {
  const originalMethod = descriptor.value as (...args: unknown[]) => unknown;
  const cacheMap = new Map<string, unknown>();

  descriptor.value = function (this: unknown, ...args: unknown[]): unknown {
    const key = JSON.stringify(args);
    if (cacheMap.has(key)) {
      console.log(`[Cache Hit] Résultat récupéré du cache pour : ${String(propertyKey)} avec ${key}`);
      return cacheMap.get(key);
    }

    const result = originalMethod.apply(this, args);
    cacheMap.set(key, result);
    return result;
  };
}