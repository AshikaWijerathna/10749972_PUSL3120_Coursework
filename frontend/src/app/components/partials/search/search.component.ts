import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent implements OnInit {

  searchWord = '';

  constructor(activatedRoute:ActivatedRoute,private router:Router) {
    activatedRoute.params.subscribe((params)=> {
      if(params['searchWord']) this.searchWord = params['searchWord'];
    });
   }

  ngOnInit(): void {
  }

  search(keyword:string):void{
    if(keyword)
    this.router.navigateByUrl('/search/' + keyword);
  }

}
