export function ScreenHeader({
  eyebrow,
  title,
  subtitle,
  actionIcon: ActionIcon,
  actionLabel,
  action,
}) {
  return (
    <header className="screen-header">
      <div className="screen-header-top">
        <p className="eyebrow">{eyebrow}</p>
        {action ? (
          action
        ) : ActionIcon && actionLabel ? (
          <div className="header-action">
            <ActionIcon size={16} />
            <span>{actionLabel}</span>
          </div>
        ) : null}
      </div>

      {title ? <h1 className="screen-title">{title}</h1> : null}
      {subtitle ? <p className="screen-subtitle">{subtitle}</p> : null}
    </header>
  );
}
