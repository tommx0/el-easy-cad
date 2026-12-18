import type { ReactNode } from 'react'
import { oeffneAdresse } from '../../persistence'
import { GITHUB_SPONSORS_URL, PROJEKT_URL } from '../community'
import { IconAktualisieren, IconBuch, IconEbenen, IconHerz } from '../components/Icons'
import { useT } from '../sprache-anbindung'
import { useUiStore } from '../store/ui-store'
import { Verweis } from '../Verweis'

function Grund({ icon, titel, children }: { icon: ReactNode; titel: string; children: string }) {
  return (
    <li>
      <span className="unterstuetzen-grund-icon">{icon}</span>
      <div>
        <b>{titel}</b>
        <span>{children}</span>
      </div>
    </li>
  )
}

export function UnterstuetzenDialog() {
  const t = useT()
  const offen = useUiStore((s) => s.unterstuetzenDialogOffen)
  const schliessen = () => useUiStore.getState().setUnterstuetzenDialogOffen(false)
  if (!offen) return null

  return (
    <div className="dialog-overlay" onMouseDown={schliessen}>
      <div
        className="dialog dialog-unterstuetzen"
        role="dialog"
        aria-modal="true"
        aria-labelledby="unterstuetzen-titel"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="unterstuetzen-kopf">
          <span className="unterstuetzen-herz">
            <IconHerz />
          </span>
          <div>
            <h2 id="unterstuetzen-titel">{t('community.unterstuetzen.titel')}</h2>
            <p>{t('community.unterstuetzen.untertitel')}</p>
          </div>
        </div>

        <p>{t('community.unterstuetzen.einleitung')}</p>

        <h3>{t('community.unterstuetzen.warumTitel')}</h3>
        <ul className="unterstuetzen-gruende">
          <Grund icon={<IconHerz />} titel={t('community.unterstuetzen.aufwandTitel')}>
            {t('community.unterstuetzen.aufwand')}
          </Grund>
          <Grund icon={<IconEbenen />} titel={t('community.unterstuetzen.fundamentTitel')}>
            {t('community.unterstuetzen.fundament')}
          </Grund>
          <Grund icon={<IconAktualisieren />} titel={t('community.unterstuetzen.pflegeTitel')}>
            {t('community.unterstuetzen.pflege')}
          </Grund>
          <Grund icon={<IconBuch />} titel={t('community.unterstuetzen.offenTitel')}>
            {t('community.unterstuetzen.offen')}
          </Grund>
        </ul>

        <div className="unterstuetzen-wissen">
          <b>{t('community.unterstuetzen.wissenTitel')}</b>
          <p>{t('community.unterstuetzen.wissen')}</p>
        </div>

        <h3>{t('community.unterstuetzen.ohneGeldTitel')}</h3>
        <p>
          {t('community.unterstuetzen.ohneGeld')}{' '}
          <Verweis url={PROJEKT_URL}>{t('community.unterstuetzen.stern')}</Verweis>
          {' · '}
          <Verweis url={`${PROJEKT_URL}/issues`}>{t('community.unterstuetzen.melden')}</Verweis>
        </p>

        <p className="dialog-hinweis">{t('community.unterstuetzen.browser')}</p>
        <div className="dialog-aktionen">
          <button type="button" onClick={schliessen}>
            {t('verwaltungsdialoge.allgemein.schliessen')}
          </button>
          <button
            type="button"
            className="unterstuetzen-knopf"
            title={GITHUB_SPONSORS_URL}
            onClick={() => void oeffneAdresse(GITHUB_SPONSORS_URL)}
          >
            <IconHerz />
            {t('community.unterstuetzen.knopf')}
          </button>
        </div>
      </div>
    </div>
  )
}
