import PropTypes from 'prop-types';

const GithubSkeleton = ({ t }) => (
  <div className="space-y-6 v1-animate-pulse" aria-busy="true" aria-label={t('github.loading')}>
    {/* Overview Bento Grid Skeleton */}
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <div className="lg:col-span-7 bg-[var(--surface-muted)] border border-[var(--border-subtle)] rounded-xl p-6 sm:p-7 space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[var(--surface-alt)]" />
          <div className="space-y-2 flex-1">
            <div className="h-5 w-48 bg-[var(--surface-alt)] rounded" />
            <div className="h-3 w-28 bg-[var(--surface-alt)] rounded" />
          </div>
        </div>
        <div className="h-10 bg-[var(--surface-alt)] rounded w-full mt-4" />
      </div>

      <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
        <div className="bg-[var(--surface-muted)] border border-[var(--border-subtle)] rounded-xl p-5 h-28" />
        <div className="bg-[var(--surface-muted)] border border-[var(--border-subtle)] rounded-xl p-5 h-28" />
        <div className="bg-[var(--surface-muted)] border border-[var(--border-subtle)] rounded-xl p-5 h-28" />
        <div className="bg-[var(--surface-muted)] border border-[var(--border-subtle)] rounded-xl p-5 h-28" />
      </div>
    </div>

    {/* Calendar Skeleton */}
    <div className="bg-[var(--surface-muted)] border border-[var(--border-subtle)] rounded-xl p-6 sm:p-8 h-64" />
  </div>
);

GithubSkeleton.propTypes = {
  t: PropTypes.func.isRequired,
};

export default GithubSkeleton;
