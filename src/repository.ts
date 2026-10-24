import type { Wizard, NewWizard, Spell, House } from "./types";
import { Log, MeasureTime, ValidateSpellPower } from "./decorators";

export class Repository<T extends { id: number }> {
  protected items: T[] = [];

  @Log
  add(item: T): void {
    this.items.push(item);
  }

  @MeasureTime
  findById(id: number): T | undefined {
    return this.items.find(item => item.id === id);
  }

  getAll(): T[] {
    return [...this.items];
  }

  update(id: number, changes: Partial<T>): boolean {
    const item = this.findById(id);

    if (!item) return false;

    Object.assign(item, changes);
    return true;
  }
}

export class WizardRepository extends Repository<Wizard> {
  // Exercice 1 : Ajouter un sorcier sans préciser l'id
  addWizard(newWizard: NewWizard): Wizard {
    const id = this.getAll().length + 1;
    const wizard = {
      ...newWizard,
      id,
    } as Wizard;
    this.add(wizard);
    return wizard;
  }

  // Exercice 2 : Filtrer les sorciers par maison
  findByHouse(house: House): Wizard[] {
    return this.getAll().filter(wizard => wizard.house === house);
  }
}

export class SpellRepository extends Repository<Spell> {
  // Exercice 4 : Appliquer le validateur de puissance sur l'ajout de sort
  @ValidateSpellPower
  override add(spell: Spell): void {
    super.add(spell);
  }
}