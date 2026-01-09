import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Group, GroupDetail } from '../models/group.model';

@Injectable({
  providedIn: 'root'
})
export class GroupService {
  constructor(private api: ApiService) { }

  getGroups(): Observable<Group[]> {
    return this.api.get('/groups');
  }

  createGroup(data: { name: string }): Observable<{ message: string, group: Group }> {
    return this.api.post('/groups', data);
  }

  joinGroup(data: { code: string }): Observable<{ message: string, groupId: string }> {
    return this.api.post('/groups/join', data);
  }

  getGroup(id: string): Observable<GroupDetail> {
    return this.api.get(`/groups/${id}`);
  }
}
