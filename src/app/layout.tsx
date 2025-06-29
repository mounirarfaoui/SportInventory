import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Gestion de Stock - Articles de Sport',
  description: 'Application de gestion de stock pour articles de sport',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>
        <div className="sport-bg">
          <svg width="100%" height="100%" viewBox="0 0 1440 260" fill="none" xmlns="http://www.w3.org/2000/svg" style={{position:'absolute',top:0,left:0}}>
            <defs>
              <linearGradient id="sportGradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#60a5fa"/>
                <stop offset="100%" stopColor="#34d399"/>
              </linearGradient>
            </defs>
            <path fill="url(#sportGradient)" fillOpacity="0.10" d="M0,160L60,154.7C120,149,240,139,360,154.7C480,171,600,213,720,197.3C840,181,960,107,1080,101.3C1200,96,1320,160,1380,192L1440,224L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z" />
            {/* Football */}
            <circle cx="180" cy="90" r="32" fill="#2563eb" fillOpacity="0.08" />
            <circle cx="180" cy="90" r="18" fill="#fff" fillOpacity="0.10" />
            {/* Basket */}
            <ellipse cx="400" cy="60" rx="28" ry="28" fill="#f59e42" fillOpacity="0.10" />
            <ellipse cx="400" cy="60" rx="18" ry="18" fill="#fff" fillOpacity="0.10" />
            {/* Haltère */}
            <rect x="600" y="80" width="60" height="16" rx="8" fill="#222" fillOpacity="0.08" />
            <rect x="590" y="76" width="12" height="24" rx="6" fill="#2563eb" fillOpacity="0.10" />
            <rect x="660" y="76" width="12" height="24" rx="6" fill="#2563eb" fillOpacity="0.10" />
            {/* Raquette */}
            <ellipse cx="900" cy="120" rx="22" ry="38" fill="#22c55e" fillOpacity="0.08" />
            <rect x="900" y="150" width="6" height="30" rx="3" fill="#22c55e" fillOpacity="0.10" />
            {/* Ballon de volley */}
            <circle cx="1200" cy="60" r="26" fill="#ef4444" fillOpacity="0.08" />
            <circle cx="1200" cy="60" r="14" fill="#fff" fillOpacity="0.10" />
            {/* Silhouette coureur */}
            <path d="M1050 110 Q1055 100 1060 110 Q1065 120 1070 110 Q1075 100 1080 110" stroke="#2563eb" strokeWidth="4" fill="none" opacity="0.10" />
            <circle cx="1070" cy="95" r="8" fill="#2563eb" fillOpacity="0.10" />
          </svg>
        </div>
        <div className="main-content-bg" style={{position:'relative',zIndex:1}}>
          {children}
          <footer style={{marginTop: 48, padding: '2em 0 0 0', borderTop: '1px solid #e5e7eb', color: '#374151', fontSize: '1.08em', background: 'none'}}>
            <div style={{maxWidth: 700, margin: '0 auto', textAlign: 'center', lineHeight: 1.7}}>
              Ce document présente le projet de fin d'études réalisé par Yassin Ben Hmaid, portant sur la création d'une application web de gestion de stock dédiée à un marché spécialisé dans la vente d'articles et d'équipements de sport.<br /><br />
              L'objectif principal de ce projet est de concevoir un outil simple, intuitif et performant permettant aux commerçants de suivre efficacement leurs produits, de surveiller les niveaux de stock, d'anticiper les ruptures et de gérer les entrées et sorties de marchandises.<br /><br />
              Le système a été développé à l'aide des technologies modernes telles que Next.js et Tailwind CSS, avec une interface en langue française, afin d'offrir une expérience utilisateur fluide et accessible.<br /><br />
              Ce projet vise à répondre à des besoins concrets sur le terrain, en facilitant la gestion quotidienne et en améliorant l'organisation interne des points de vente spécialisés dans le domaine sportif.
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
} 