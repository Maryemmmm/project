import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './sharedComponement/header/header';
import { Home } from './pages/home/home';
import { Footer } from './sharedComponement/footer/footer';
import { ListConf } from './pages/list-conf/list-conf';
import { UserProfile } from './sharedComponents/user-profile/user-profile';
import { FriendsList } from './sharedComponents/friends-list/friends-list';
import { Notifications } from './sharedComponents/notifications/notifications';

@Component({
 imports: [
    RouterOutlet,
    Header,
    Home,
    Footer,
    ListConf,
    UserProfile,
    FriendsList,
    Notifications
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('project');
}
