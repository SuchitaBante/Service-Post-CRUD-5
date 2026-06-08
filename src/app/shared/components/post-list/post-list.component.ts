import { Component, OnInit } from '@angular/core';
import { Ipost } from '../../models/Ipost';
import { PostService } from '../../services/postservice.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { SnackBarService } from '../../services/sanckBar';

@Component({
  selector: 'app-post-list',
  templateUrl: './post-list.component.html',
  styleUrls: ['./post-list.component.scss']
})
export class PostListComponent implements OnInit {
  constructor(private _postservice:PostService, private _matDialog:MatDialog ,private _snackBar:SnackBarService){}
  ngOnInit(): void {
  this.getall()
  }
getAllPost!:Ipost[]


getall(){
  this._postservice.fetchAllPosts().subscribe({
    next: (data)=>{
      this.getAllPost=data
    }
  })
}
onEditpost(editObj:Ipost){
  this._postservice.editpostObj(editObj)

}
onRemovepost(removeID:string){
  let config= new MatDialogConfig();
  config.width='400'
  config.disableClose=true
  config.data=`Are you sure you want to remove the Post with Id ${removeID}...?`

  let _matRef=this._matDialog.open(GetConfirmComponent, config);
  _matRef.afterClosed().subscribe((GetConfirm)=>{
    if(GetConfirm){
this._postservice.removePost(removeID).subscribe({
  next: (data)=>{
    this._snackBar.openSnackBar(data.msg)
  },
  error:(err)=>{
    this._snackBar.openSnackBar(err)
  }
})
    }
  })

}
TrackByFun(index: number, item:Ipost){
  return item.serviceId

}
}
