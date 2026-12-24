import { createElement } from 'react';
import { getIcon } from '../utils/icons';

/** JSX içinde isimle ikon çizmek için: <DynamicIcon name="Camera" size={18} /> */
export default function DynamicIcon({ name, ...props }) {
  return createElement(getIcon(name), props);
}
