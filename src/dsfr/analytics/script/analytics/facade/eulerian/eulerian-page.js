import api from '../../../../api';
import { Page } from '../../collector/provider/page';
import { validateString, validateArray } from '../../utils/type-validator';
import normalize from '../../utils/normalize';
import getSuper from '../../utils/get-super';

const validateLabels = (value, name) => {
  const labels = validateArray(value, name);
  if (labels === null) return null;
  if (labels.length > 5) api.inspector.warn(`analytics ${name} accepts up to 5 labels, extra labels ignored`);
  const valid = labels.slice(0, 5).map((label, index) => validateString(label, `${name}[${index}]`));
  return valid.includes(null) ? null : valid;
};

class EulerianPage extends Page {
  set (key, value) {
    if (key === 'pagelabel') {
      const labels = validateLabels(value, `page.${key}`);
      if (labels !== null) this._config[key] = labels;
      return;
    }
    super.set(key, value);
  }

  get layer () {
    const layer = getSuper(Page, this, 'layer');
    const data = Object.entries(layer).map(([key, value]) => [key, normalize(value)]).flat();

    Object.entries(this._config).forEach(([key, value]) => {
      if (key in layer) return;
      if (key === 'pagelabel') {
        const labels = validateLabels(value, `context.page.${key}`);
        if (labels === null) return;
        const normalized = Array.from({ length: 5 }, (_, index) => normalize(labels[index] || ''));
        if (normalized.some(label => label)) data.push(key, normalized.join(','));
        return;
      }
      const valid = validateString(value, `context.page.${key}`);
      if (valid !== null && valid !== '') data.push(key, normalize(valid));
    });

    return data;
  }
}

export default EulerianPage;
