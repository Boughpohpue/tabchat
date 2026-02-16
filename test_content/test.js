import { Gimme } from 'https://boughpohpue.github.io/just.js/compiled/just.js-1.0.1.js';
import { TabchatMessage } from '../content/tabchat_message.js';
import { TabchatRoom } from '../content/tabchat_room.js';
import { TabchatHub } from '../content/tabchat_hub.js';


const testRoomName = "test-room";
const testMessage = "Test message";
const testEchoMessage = "Testing echo";
const testSender = Gimme.randomUuid;


console.warn("Starting Tabchat tests...\n\n");


// Test 1: Tworzenie wiadomości
console.warn("TEST 1: Creating a message");
const message = TabchatMessage.create(testMessage, testRoomName);
console.warn("Message Object:");
console.log(JSON.stringify(message, null, 3));

console.warn("\n\nTEST 2: Parsing message");
const parsedMessage = TabchatMessage.parse({ message: testMessage, room: testRoomName });
console.warn("Parsed Message:");
console.log(JSON.stringify(parsedMessage, null, 3));

// Test 3: Inicjalizacja Hubu
console.warn("\n\nTEST 3: Initializing Hub");
TabchatHub.init();
console.warn("Hub ID:");
console.log(TabchatHub.id);

// Test 4: Dodawanie pokoju
console.warn("\n\nTEST 4: Adding Room");
const roomAdded = TabchatHub.addRoom(testRoomName);
console.log(`Room added: ${roomAdded ? "YES" : "NO"}`);

// Test 5: Wysłanie wiadomości do huba
console.warn("\n\nTEST 5: Sending message to hub");
TabchatHub.echo(new TabchatMessage("test", testEchoMessage, testRoomName, testSender));
console.warn("Message sent to hub");


// Test 6: Test echo w pokoju (symulacja odbioru wiadomości)
console.warn(`\n\nTEST 6: Handle echo test using message='${testEchoMessage}'`);

let receivedMessage = null;
const handler = (event) => {
  receivedMessage = event.data;
  console.warn("Message received in handler:");
  console.log(JSON.stringify(receivedMessage, null, 3));

  if (receivedMessage && receivedMessage.message === testEchoMessage) {
    console.warn("TEST 6 PASSED: Echo message successfully received.");
  } else {
    console.warn("TEST 6 FAILED: Echo message not received or mismatched.");
  }
};

// Zmieniamy handler dla pokoju
TabchatHub.adjustRoom(testRoomName, handler);

// Wysyłamy wiadomość do pokoju
TabchatHub.echo(new TabchatMessage("test", testEchoMessage, testRoomName, testSender));
