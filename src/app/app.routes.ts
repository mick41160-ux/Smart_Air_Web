import { Routes } from "@angular/router";
import { Home } from "./pages/home/home";
import { RoomDetail } from "./pages/room-detail/room-detail";
import { Profile } from "./pages/profile/profile";
import { AdminDashboard } from "./pages/admin-dashboard/admin-dashboard";
import { RoomManagement } from "./pages/room-management/room-management";
import { AutomationRules } from "./pages/automation-rules/automation-rules";
import { Devices } from "./pages/devices/devices";
import { Users } from "./pages/users/users";
import {History} from "./pages/history/history";



export const routes:Routes =[
    {path : "", component : Home},
    {path : "**", redirectTo : ""},
    {path : "room/:id", component : RoomDetail},
    {path : "profile", component : Profile},
    {path : "admin", component : AdminDashboard},
    {path : "admin/rooms", component : RoomManagement},
    {path : "admin/automation-rules", component : AutomationRules},
    {path : "admin/devices", component : Devices},
    {path : "admin/users", component : Users},
    {path : "admin/history", component : History}
]