interface MenuItem {
  title: string
  description: string
  price: string
  note?: string
  image: string
}

interface MenuCardProps {
  item: MenuItem
}

export function MenuCard({ item }: MenuCardProps) {
  return (
    <article className="menu-card stagger-item group">
      <div className="menu-card-media">
        <img src={item.image} alt={item.title} className="menu-card-image" loading="lazy" />
      </div>
      <div className="menu-card-body">
        <div className="menu-card-heading">
          <div>
            <p>{item.note}</p>
            <h3>{item.title}</h3>
          </div>
          <span>{item.price}</span>
        </div>
        <p className="menu-description">{item.description}</p>
      </div>
    </article>
  )
}
