import { Is, Otis } from 'https://boughpohpue.github.io/just.js/compiled/just.js-1.0.1.js';
import { TabchatMessage } from './tabchat_message.js';

export class TabchatRoom {
  static isValidName(name) {
    return !!name && name.length > 0;
  }
  static isValidHandler(handler) {
    return Is.thisFunction(handler);
  }

  _room = null;
  _onmessage = undefined;

  get isOpen() {
    return !!this._room;
  }
  get roomName() {
    return this._room ? this._room.name : "N/A";
  }

  constructor(name, handler = undefined) {
    try {
      if (!TabchatRoom.isValidName(name)) {
        throw new Error("Invalid room name!");
      }
      if (handler !== undefined && !TabchatRoom.isValidHandler(handler)) {
        throw new Error("Handler must be a function!");
      }
      this._room = new BroadcastChannel(name);
      this._room.onmessage = this.onEcho.bind(this);
      this.adjust(handler);
    } catch (e) {
      Otis.log(e, `${TabchatRoom.name}.constructor`);
      throw e;
    }
  }

  adjust(handler) {
    if (this._onmessage || !TabchatRoom.isValidHandler(handler)) {
      return false;
    }
    this._onmessage = handler;
    return true;
  }
  close() {
    if (!this.isOpen) {
      return false;
    }
    this._room.close();
    this._room = null;
    return true;
  }
  echo(data) {
    if (!this.isOpen || !data) {
      return false;
    }

    if (data instanceof TabchatMessage) data.update();
    else data = new TabchatMessage("untitled", data, this.roomName);

    this._room.postMessage(data);
    return true;
  }
  onEcho(event) {
    if (this._onmessage) {
      this._onmessage(event);
    }
  }
}

export default TabchatRoom;
