import { Injectable } from "@angular/core";
import { Ipost } from "../models/Ipost";
import { Observable , of, Subject} from "rxjs";
import { Ires } from "../models/Ipost";
import { tick } from "@angular/core/testing";

@Injectable({
    providedIn: 'root'
})
export class PostService {
    private editPostObjSub$: Subject<Ipost>= new Subject<Ipost>();
    editpostObjects:Observable<Ipost>=this.editPostObjSub$.asObservable()

    postArr:Array<Ipost> = [
        {
            serviceId: "S101",
            serviceName: "Home Cleaning",
            provider: "CleanPro",
            price: 999
        },
        {
            serviceId: "S102",
            serviceName: "AC Repair",
            provider: "CoolFix",
            price: 1499
        },
        {
            serviceId: "S103",
            serviceName: "Plumbing",
            provider: "QuickPlumb",
            price: 799
        },
        {
            serviceId: "S104",
            serviceName: "Electrician",
            provider: "Spark Electricals",
            price: 699
        },
        {
            serviceId: "S105",
            serviceName: "Laptop Repair",
            provider: "TechCare",
            price: 1999
        },
        {
            serviceId: "S106",
            serviceName: "Car Wash",
            provider: "AutoShine",
            price: 499
        }
    ];
    fetchAllPosts():Observable<Ipost[]>{
       return of(this.postArr)
    }
    createpost(newObj:Ipost):Observable<Ires<Ipost>>{
        this.postArr.unshift(newObj)
        return of({
            msg:`The post with Id ${newObj.serviceId}is Added Successfully....`,
            data:newObj
        })
}
editpostObj(editObj:Ipost){
    this.editPostObjSub$.next(editObj)

}
updatePostObj(updatedObj:Ipost){
    let GETINDEX=this.postArr.findIndex((p)=>p.serviceId===updatedObj.serviceId)
    this.postArr[GETINDEX]=updatedObj;
    return of({
        msg:`The Post With Id  ${updatedObj.serviceId} is Updated Successfully...!!!`,
        data: updatedObj
    })
}
removePost(removeID:string){
    let GETINDEX= this.postArr.findIndex((p)=>p.serviceId===removeID)
  let arr=  this.postArr.splice(GETINDEX,1)
  return of({
    msg: `The post with id ${removeID}is removed Successfully...!!`,
    data: arr[0]
  })

}
}