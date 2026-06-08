import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Ipost } from '../../models/Ipost';
import { PostService } from '../../services/postservice.service';
import { SnackBarService } from '../../services/sanckBar';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {
  editObjPatch!:Ipost

  constructor(private _postservice:PostService, private _snackBar:SnackBarService
  ){}
  ngOnInit(): void {
    this.EditObj()
  }
  @ViewChild('postForm') postForm!:NgForm
isInEditMode:boolean=false

onAddpost(){
  if(this.postForm.form.valid){
    let New_Obj:Ipost={
      ...this.postForm.form.value,
      serviceId:Date.now().toString()
    }
    this._postservice.createpost(New_Obj).subscribe({
      next: (data)=>{
        this._snackBar.openSnackBar(data.msg)
        this.postForm.reset()
      }
    })
  }

}

EditObj(){
  this._postservice.editpostObjects.subscribe({
    next: (data)=>{
      this.editObjPatch=data
      this.isInEditMode=true
      this.postForm.form.patchValue(data)
    }
  })
}

onUpdatePost(){
if (this.postForm.form.valid){
  let Updated_Obj:Ipost={
    ...this.postForm.form.value,
    serviceId:this.editObjPatch.serviceId
  }
  this._postservice.updatePostObj(Updated_Obj).subscribe({
    next:(data)=>{
      this._snackBar.openSnackBar(data.msg)
      this.isInEditMode=false
      this.postForm.reset()
    }
  })
}
}
}
