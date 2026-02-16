import { Gimme } from 'https://boughpohpue.github.io/just.js/compiled/just.js-1.0.1.js';

export class TabchatMessage {
  subject;
  message;
  room;
  sender;
  recipient;
  timestamp;

  constructor(subject, message, room = null, sender = null, recipient = null, timestamp = null) {
    this.subject = subject;
    this.message = message;
    this.room = room;
    this.sender = sender;
    this.recipient = recipient;
    this.timestamp = !!timestamp ? timestamp : Gimme.currentTime;
  }

  update() {
    this.timestamp = Gimme.currentTime;
  }

  static create(content, room) {
    return new TabchatMessage("untitled", content, room);
  }
  static parse(data) {
    if (!data) return null;

    if (typeof data === "string") {
      try {
        const msg = JSON.parse(data);
        data = msg;
      } catch (e) {
        data = { message: data };
      }
    }

    if (TabchatMessage.isThorough(data)) {
      return new TabchatMessage(data.subject, data.message, data.room, data.sender, data.recipient, data.timestamp);
    } else if (TabchatMessage.isValid(data)) {
      return new TabchatMessage(
        !!data.subject ? data.subject : "untitled",
        data.message,
        !!data.room ? data.room : undefined,
        !!data.sender ? data.sender : undefined,
        !!data.recipient ? data.recipient : undefined,
        !!data.timestamp ? data.timestamp : undefined
      );
    } else {
      return new TabchatMessage("untitled", JSON.stringify(data));
    }
  }

  static isValid(data) {
    return !!data.message;
  }
  static isThorough(data) {
    return TabchatMessage.isValid(data) && !!data.subject && !!data.room && !!data.sender && !!data.recipient;
  }
  static isPublic(data) {
    return data.recipient === "all";
  }
  static isPing(data) {
    return data.subject === "handshake" && data.message === "ping";
  }
  static isPong(data) {
    return data.subject === "handshake" && data.message === "pong";
  }
}

export default TabchatMessage;
