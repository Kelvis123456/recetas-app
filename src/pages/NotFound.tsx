import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export function NotFound() {
  const { t } = useTranslation()
  return (
    <main className="p-8 text-ink dark:text-dark-text">
      <h1 className="text-2xl font-bold">{t('notFound.title')}</h1>
      <Link to="/" className="mt-4 inline-block underline">{t('notFound.back')}</Link>
    </main>
  )
}
