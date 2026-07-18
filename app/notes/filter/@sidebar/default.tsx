import css from './SidebarNotes.module.css';

export default function SidebarDefault() {
  const tags = ['Todo', 'Work', 'Personal', 'Meeting', 'Shopping'];

  return (
    <ul className={css.menuList}>
      {/* список тегів */}
      <li className={css.menuItem}>
        <a href={`/notes/filter/All`} className={css.menuLink}>
          All notes
        </a>
      </li>
      <li className={css.menuItem}>
        {tags.map(tag =>
          <a href={`/notes/filter/${tag}`} className={css.menuLink} key={tag}>
            {tag}
          </a>
        )}
      </li>
    </ul>
  );
}
