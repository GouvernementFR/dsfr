import { Action } from '../../action/action';
import { ActionMode } from '../../action/action-mode';

class MatomoAction extends Action {
  _getLayer (data = {}) {
    if (this._isMuted) return [];
    if (this._mode !== ActionMode.IN) this._sentData.push(JSON.stringify(data));

    return {
      category: this._labels[1] || this._labels[4],
      action: this._mode === ActionMode.IN ? `${this._labels[0]}_in` : this._labels[0],
      name: this._title,
      value: undefined
    };
  }
}

export default MatomoAction;
