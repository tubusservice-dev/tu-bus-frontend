import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { GeoCoverageState, GeoSearchHit } from '@models/geo.model';
import { SearchInputComponent } from '../../search-input/search-input.component';

/**
 * First step of the zoning modal: one row per state with service (its name,
 * how many municipalities have it and a few of them) and a search box that
 * jumps straight to a municipality. Presentational: the modal owns the data
 * and the search.
 */
@Component({
  selector: 'app-zoning-state-step',
  standalone: true,
  imports: [SearchInputComponent],
  templateUrl: './zoning-state-step.component.html',
  styleUrl: './zoning-state-step.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ZoningStateStepComponent {
  readonly states = input.required<GeoCoverageState[]>();
  /** Search results; null while the box has fewer than two characters. */
  readonly hits = input<GeoSearchHit[] | null>(null);
  readonly searching = input(false);
  readonly query = input('');
  /** The customer's current state and municipality, highlighted. */
  readonly currentStateId = input<string | null>(null);
  readonly currentMunicipalityId = input<string | null>(null);

  readonly queryChange = output<string>();
  readonly stateSelected = output<GeoCoverageState>();
  readonly hitSelected = output<GeoSearchHit>();

  protected municipalityCount(entry: GeoCoverageState): string {
    const n = entry.municipalities.length;
    return n === 1 ? '1 municipio' : `${n} municipios`;
  }
}
