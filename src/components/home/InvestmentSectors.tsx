import { investmentSectors, sectorIconsApproval, sectorsApproval } from '../../data/investmentSectors'
import { SectorIcon } from '../common/SectorIcon'
import { DraftMarker } from '../common/DraftMarker'

export function InvestmentSectors() {
  return (
    <section id="sectors" className="sectors section" aria-labelledby="sectors-title" data-content-status={sectorsApproval.status}>
      <div className="container">
        <h2 id="sectors-title" className="section-title">
          Invest In
        </h2>
        <ul className="sector-grid">
          {investmentSectors.map((sector) => (
            <li key={sector.id} className="sector">
              <span className="sector__icon">
                <SectorIcon name={sector.icon} />
              </span>
              <span className="sector__label">{sector.label}</span>
            </li>
          ))}
        </ul>
        <DraftMarker approvals={[sectorsApproval, sectorIconsApproval]}>
          Sector list from the original Saudi Investment Group site — pending confirmation for Malaysia.
        </DraftMarker>
      </div>
    </section>
  )
}
