import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

type Page = 'overview' | 'rooms' | 'modes' | 'devices' | 'users' | 'history' | 'profile';
type MetricKey = 'CO₂' | 'อุณหภูมิ' | 'PM2.5' | 'TVOCs' | 'ความชื้น';

interface Room {
  name: string; building: string; floor: string; state: 'ดีมาก' | 'ปานกลาง' | 'ควรตรวจสอบ';
  co2: number; temp: number; humidity: number; pm25: number; tvoc: number;
  acOn: boolean; setpoint: number; fan: number; mode: string; deviceOnline: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  readonly Math = Math;
  page: Page = 'overview';
  adminView = true;
  selectedRoomIndex = 0;
  selectedRange = '24 ชั่วโมง';
  search = '';
  toast = '';
  chartMetric: MetricKey = 'CO₂';
  readonly nav: { id: Page; label: string; icon: string; adminOnly?: boolean }[] = [
    { id:'overview', label:'ภาพรวม', icon:'dashboard' },
    { id:'rooms', label:'ห้องควบคุม', icon:'air' },
    { id:'modes', label:'โหมดอัตโนมัติ', icon:'tune', adminOnly:true },
    { id:'devices', label:'อุปกรณ์', icon:'sensors', adminOnly:true },
    { id:'users', label:'ผู้ใช้และสิทธิ์', icon:'group', adminOnly:true },
    { id:'history', label:'ประวัติระบบ', icon:'history', adminOnly:true },
  ];
  rooms: Room[] = [
    { name:'ห้องปฏิบัติการ 1', building:'อาคารวิทยบริการ', floor:'ชั้น 2 · 204', state:'ดีมาก', co2:612, temp:25.4, humidity:53, pm25:8, tvoc:112, acOn:true, setpoint:24, fan:2, mode:'Classroom', deviceOnline:true },
    { name:'ห้องเรียน 302', building:'อาคารวิทยบริการ', floor:'ชั้น 3 · 302', state:'ปานกลาง', co2:1048, temp:27.1, humidity:61, pm25:19, tvoc:208, acOn:true, setpoint:25, fan:3, mode:'Classroom', deviceOnline:true },
    { name:'ห้องประชุม A', building:'อาคารวิทยบริการ', floor:'ชั้น 1 · 108', state:'ควรตรวจสอบ', co2:1682, temp:28.3, humidity:68, pm25:38, tvoc:412, acOn:false, setpoint:26, fan:1, mode:'Office', deviceOnline:false },
  ];
  readonly history = [
    {time:'10:42', room:'ห้องปฏิบัติการ 1', event:'ปรับอุณหภูมิแอร์', detail:'24°C → 23°C', by:'Auto · Classroom', type:'auto'},
    {time:'10:18', room:'ห้องเรียน 302', event:'ค่าคาร์บอนไดออกไซด์สูง', detail:'เกินเกณฑ์ 1,000 ppm', by:'ระบบแจ้งเตือน', type:'alert'},
    {time:'09:56', room:'ห้องปฏิบัติการ 1', event:'เปิดเครื่องปรับอากาศ', detail:'ตั้งอุณหภูมิ 24°C', by:'อ.สมชาย · ผู้ใช้', type:'user'},
    {time:'09:30', room:'ห้องประชุม A', event:'อุปกรณ์ออฟไลน์', detail:'ไม่พบสัญญาณ 5 นาที', by:'Smart Air Controller', type:'alert'},
  ];
  readonly users = [
    {name:'อ.สมชาย ใจดี',email:'somchai@msu.ac.th',role:'ผู้ดูแลระบบ',status:'อนุมัติ',initial:'ส'},
    {name:'พิมพ์ชนก แสงดี',email:'pimchanok@msu.ac.th',role:'ผู้ใช้ทั่วไป',status:'อนุมัติ',initial:'พ'},
    {name:'ธนกฤต วัฒนชัย',email:'thanakrit@msu.ac.th',role:'รอจัดสิทธิ์',status:'รออนุมัติ',initial:'ธ'},
  ];
  get room(): Room { return this.rooms[this.selectedRoomIndex]; }
  get filteredRooms(): Room[] {
    const q = this.search.trim().toLocaleLowerCase('th');
    return this.rooms.filter(r => `${r.name} ${r.building} ${r.floor}`.toLocaleLowerCase('th').includes(q));
  }
  get healthyCount(): number { return this.rooms.filter(r => r.state === 'ดีมาก').length; }
  get activeCount(): number { return this.rooms.filter(r => r.acOn).length; }
  get onlineCount(): number { return this.rooms.filter(r => r.deviceOnline).length; }
  get title(): string {
    const titles: Record<Page,string> = {overview:'ภาพรวมระบบ',rooms:'ห้องควบคุม',modes:'โหมดและกฎอัตโนมัติ',devices:'อุปกรณ์ควบคุม',users:'ผู้ใช้และสิทธิ์',history:'ประวัติระบบ',profile:'โปรไฟล์ของฉัน'};
    return titles[this.page];
  }
  setPage(page: Page): void { this.page = page; }
  setRoom(index: number): void { this.selectedRoomIndex = index; this.page = 'rooms'; }
  toggleAc(): void { this.room.acOn = !this.room.acOn; this.notify(this.room.acOn ? 'ส่งคำสั่งเปิดเครื่องปรับอากาศแล้ว' : 'ส่งคำสั่งปิดเครื่องปรับอากาศแล้ว'); }
  adjustTemp(delta: number): void { this.room.setpoint = Math.max(16, Math.min(30, this.room.setpoint + delta)); this.notify(`ตั้งอุณหภูมิเป้าหมาย ${this.room.setpoint}°C แล้ว`); }
  setMode(mode: string): void { this.room.mode = mode; this.notify(`เปลี่ยนเป็น ${mode} Mode แล้ว`); }
  setFan(fan: number): void { this.room.fan = fan; this.notify(`ปรับระดับพัดลมเป็น ${fan} แล้ว`); }
  approveUser(name: string): void { this.notify(`อนุมัติสิทธิ์ ${name} แล้ว`); }
  notify(message: string): void { this.toast = message; window.setTimeout(() => this.toast = '', 2600); }
  metricValue(room: Room, key: MetricKey): string {
    if (key === 'CO₂') return `${room.co2.toLocaleString()} ppm`;
    if (key === 'อุณหภูมิ') return `${room.temp.toFixed(1)}°C`;
    if (key === 'PM2.5') return `${room.pm25} µg/m³`;
    if (key === 'TVOCs') return `${room.tvoc} ppb`;
    return `${room.humidity}%`;
  }
  trend(key: MetricKey): string { return key === 'CO₂' ? '−8.4%' : key === 'อุณหภูมิ' ? '−0.6°' : key === 'PM2.5' ? '+2 µg/m³' : key === 'TVOCs' ? '−12%' : '+1%'; }
}
