// Reserved space in the shape of the page while the first snapshot is being read.
export function Skeleton() {
  return (
    <div>
      <span className="sr-only" role="status">
        Đang đọc trạng thái từ chain…
      </span>
      <div className="skeleton-page" aria-hidden="true">
        <div className="skeleton sk-line" />
        <div className="skeleton sk-title" />
        <div className="skeleton-row">
          <div className="skeleton sk-card" />
          <div className="skeleton sk-card" />
        </div>
        <div className="skeleton sk-stepper" />
        <div className="skeleton sk-card sk-card-tall" />
      </div>
    </div>
  )
}
