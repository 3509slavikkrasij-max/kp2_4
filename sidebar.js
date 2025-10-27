async function createRoom() {
    if (!this.newRoomName.trim()) return;
    const roomId = 'room_' + Math.floor(Math.random()*1000); // тестовий id
    this.newRoomId = roomId;
    this.roomId = roomId;
    this.rooms.push({ roomId: roomId, name: this.newRoomName.trim() });
    this.newRoomName = '';
}

async function fetchRoomsWithNames() {
    // Тестовий масив кімнат
    this.rooms = [
        { roomId: '1', name: 'General' },
        { roomId: '2', name: 'Random' },
    ].sort((a,b) => a.roomId.localeCompare(b.roomId));
    if(this.rooms.length > 0 && !this.roomId) {
        this.roomId = this.rooms[0].roomId;
    }
}
