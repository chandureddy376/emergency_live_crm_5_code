import { DatePipe } from '@angular/common';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, Subscription } from 'rxjs';
import { mandateservice } from '../../mandate.service';
import { sharedservice } from '../../shared.service';
import * as moment from 'moment';

declare var $: any;
declare var swal: any;

@Component({
  selector: 'app-priority-dashboard',
  templateUrl: './priority-dashboard.component.html',
  styleUrls: ['./priority-dashboard.component.css']
})
export class PriorityDashboardComponent implements OnInit {

  public clicked: boolean = false;
  public clicked1: boolean = false;
  public clicked2: boolean = false;
  public clicked3: boolean = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private _mandateservice: mandateservice,
    private _sharedservice: sharedservice,
    public datepipe: DatePipe) {
    setTimeout(() => {
      $('.ui.dropdown').dropdown();
      $('.ui.label.fluid.dropdown').dropdown({
        useLabels: false
      });
    }, 1000);
    this.route.queryParams.subscribe((data) => {
      this.routeparams = data;
    })
  }

  // @ViewChild('basicTimer') basicTimer: CdTimerComponent;

  private isCountdownInitialized: boolean;
  filterLoader: boolean = true;
  routeparams: any;
  fromdate: any;
  todate: any;
  rmid: any;
  execid: any;
  propertyid: any;
  propertyname: any;
  static count: number;
  executives: any;
  execname: any;
  allTimevisitedparam: any;
  todaysvisitedparam: any;
  allvisitparam: any;
  yesterdayparam: any;
  currentDate = new Date();
  todaysdate: any;
  currentdateforcompare = new Date();
  todaysdateforcompare: any;
  threedaysdateforcompare: any;
  tomorrowsdateforcompare: any;
  stagevalue: any;
  stagestatusval: any;
  stagestatusvaltext: any;
  stagestatus = false;
  username: any;
  datecustomfetch: any;
  withoutQueryParams$: Observable<boolean>;
  dateRange: Date[];
  mandateprojects: any;
  copyofmandateprojects: any;
  propertyfilterview: boolean = false;
  searchTerm: string = '';
  copyOfExecutiveOverdueInfo: any;
  mandateexecutives: any;
  copymandateexecutives: any;
  searchTerm_executive: string = '';
  roleid: any;
  userid: any;
  departid: any;
  role_type: any;
  hotleadsCount: number = 0;
  hotvisitsCount: number = 0;
  warmleadsCount: number = 0;
  warmvisitsCount: number = 0;
  coldleadsCount: number = 0;
  coldvisitsCount: number = 0;
  source: any;
  sourcelist: any;
  copyofsources: any;
  searchTerm_source: string = '';
  sourceFilter: boolean = false;
  isSidebarHovered: boolean = false;
  private hoverSubscription: Subscription;
  executivefilterview: boolean = false;
  nextActionStart: moment.Moment | null = null;
  nextActionEnd: moment.Moment | null = null;
  @ViewChild('scrollContainer') scrollContainer: ElementRef;
  selectedCategory: any = '';
  callerleads: any;
  mandateProperty_ID: any;
  roleTeam: any;
  selectedTeamType: any;
  selectedEXECUTIVES: any;
  selectedEXECUTIVEIDS: any;
  selectedMandateProp = '';
  reassignListExecutives: any;
  selectedAssignedleads: any;
  selectedLeadExecutiveIds: any;
  maxSelectedLabels: number = Infinity;
  randomCheckVal: any = '';
  filteredproject: any = '';
  selectedReassignTeamType: any = '';
  reassignedResponseInfo: any;
  calledLead: any;
  selectedRecordExec: any;
  audioList: any;
  onRecordExecList: any;
  reassignleadsCount: number = 0;
  isRestoredFromSession = false;
  callOption: any;
  yesterdayDateStore: any;

  ngOnInit() {
    this.roleid = localStorage.getItem('Role');
    this.userid = localStorage.getItem('UserId');
    this.username = localStorage.getItem('Name');
    this.departid = localStorage.getItem('Department');
    this.role_type = localStorage.getItem('role_type');
    this.mandateProperty_ID = localStorage.getItem('property_ID');
    this.callOption = localStorage.getItem('callAccess');

    this.hoverSubscription = this._sharedservice.hoverState$.subscribe((isHovered) => {
      this.isSidebarHovered = isHovered;
    });

    // *********************load the required template files*********************
    let node1: any = document.createElement('link');
    node1.setAttribute('href', 'https://fonts.googleapis.com/css?family=Roboto:300,400,500,700,900|Roboto+Slab:400,700');
    node1.rel = 'stylesheet';
    node1.type = 'text/css';
    node1.id = "dashboard_dynamic_links_1";
    document.getElementsByTagName('head')[0].appendChild(node1);

    let node2: any = document.createElement('link');
    node2.setAttribute('href', 'https://fonts.googleapis.com/icon?family=Material+Icons+Round');
    node2.rel = 'stylesheet';
    node2.type = 'text/css';
    node2.id = "dashboard_dynamic_links_2";
    document.getElementsByTagName('head')[0].appendChild(node2);

    let node3: any = document.createElement('link');
    node3.setAttribute('href', 'https://lead247.in/assets/css/material-dashboard.css?v=3.0.0');
    node3.rel = 'stylesheet';
    node3.type = 'text/css';
    node3.id = "dashboard_material_css";
    document.getElementsByTagName('head')[0].appendChild(node3);

    let node5: any = document.createElement('script');
    node5.src = 'https://cdn.jsdelivr.net/momentjs/latest/moment.min.js';
    node5.type = 'text/javascript';
    node5.async = true;
    node5.charset = 'utf-8';
    node5.id = "dashboard_dynamic_links_5";
    document.getElementsByTagName('head')[0].appendChild(node5);

    let node6: any = document.createElement('script');
    node6.src = 'https://cdn.jsdelivr.net/npm/daterangepicker/daterangepicker.min.js';
    node6.type = 'text/javascript';
    node6.charset = 'utf-8';
    node6.id = "dashboard_dynamic_links_6";
    document.getElementsByTagName('head')[0].appendChild(node6);

    let node7: any = document.createElement('link');
    node7.setAttribute('href', 'https://cdn.jsdelivr.net/npm/daterangepicker/daterangepicker.css');
    node7.rel = 'stylesheet';
    node7.type = 'text/css';
    node7.id = "dashboard_dynamic_links_7";
    document.getElementsByTagName('head')[0].appendChild(node7);

    // *********************load the required template files*********************

    if (localStorage.getItem('Role') == null) {
      this.router.navigateByUrl('/login');
    }

    this.mandateprojectsfetch();
    if (this.roleid == 1 || this.roleid == '2' || this.role_type == '1' || this.roleid == '50013' || this.roleid == '50014') {
      this.getsourcelist();
      this.getmandateExecutives()
    }

    const savedState = sessionStorage.getItem('overdues_state');

    if (savedState) {
      const state = JSON.parse(savedState);
      this.isRestoredFromSession = true;
      this.selectedCategory = state.category;
      this.fromdate = state.fromdate;
      this.todate = state.todate;
      this.execid = state.execid;
      this.execname = state.execname
      this.propertyid = state.propertyid;
      this.propertyname = state.propertyname
      this.source = state.source;

      PriorityDashboardComponent.count = state.page;
      this.callerleads = state.leads;

      switch (state.dateFilterType) {
        case 'today':
          this.clicked1 = true;
          break;
        case 'yesterday':
          this.clicked2 = true;
          break;
        case 'last7':
          this.clicked3 = true;
          break;
        default:
          this.clicked = true;
      }

      if (this.selectedCategory == undefined || this.selectedCategory == null || this.selectedCategory == '') {
        this.selectedCategory = 'Hot Leads';
      }

      if (this.execid) {
        this.executivefilterview = true;
        if (localStorage.getItem('Role') == '1' || localStorage.getItem('Role') == '2' || this.role_type == '1') {
          this.rmid = this.execid;
        } else {
          this.rmid = localStorage.getItem('UserId');
        }
      } else {
        this.executivefilterview = false;
        if (localStorage.getItem('Role') == '1' || localStorage.getItem('Role') == '2' || this.role_type == 1) {
          this.rmid = "";
        } else {
          this.rmid = localStorage.getItem('UserId');
        }
      }

      if ((this.fromdate == '' || this.fromdate == undefined) || (this.todate == '' || this.todate == undefined)) {
        this.fromdate = '';
        this.todate = '';
      }

      if (this.propertyid) {
        this.propertyfilterview = true;
      } else {
        this.propertyfilterview = false;
      }

      if (this.source == '' || this.source == null || this.source == undefined) {
        this.sourceFilter = false;
      } else {
        this.sourceFilter = true;
      }


      setTimeout(() => {
        this.scrollContainer.nativeElement.scrollTop = state.scrollTop;
      }, 0);
      this.filterLoader = false;
      // 🔴 IMPORTANT
      this.batch1trigger();
    }

    this.getleadsdata();
    // }

  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.initializeNextActionDateRangePicker();
      // this.resetScroll();
    }, 0)
  }

  ngAfterViewChecked() {
    if (!this.isCountdownInitialized) {
      this.isCountdownInitialized = true;
      $('.modalclick').click(function () {
        $('.modalclick').removeClass('modal-backdrop');
        $('.modalclick').removeClass('fade');
        $('.modalclick').removeClass('show');
        document.getElementsByClassName('more_filter_maindiv')[0].setAttribute("hidden", '');
      });
    }
  }

  ngOnDestroy() {
    let element1 = document.getElementById('dashboard_dynamic_links_1');
    let element2 = document.getElementById('dashboard_dynamic_links_2');
    let element3 = document.getElementById('dashboard_material_css');
    let element5 = document.getElementById('dashboard_dynamic_links_5');
    let element6 = document.getElementById('dashboard_dynamic_links_6');
    if (element1) {
      element1.parentNode.removeChild(element1);
    }
    if (element2) {
      element2.parentNode.removeChild(element2);
    }
    if (element3) {
      element3.parentNode.removeChild(element3);
    }
    if (element5) {
      element5.parentNode.removeChild(element5);
    }
    if (element6) {
      element6.parentNode.removeChild(element6);
    }
    this.hoverSubscription.unsubscribe();
  }

  getsourcelist() {
    if (this.roleid == 1 || this.roleid == '2') {
      this._sharedservice.sourcelist().subscribe(sources => {
        this.sourcelist = sources;
        this.copyofsources = sources;
      })
    }
  }

  mandateprojectsfetch() {
    this._mandateservice.getmandateprojects().subscribe(mandates => {
      if (mandates['status'] == 'True') {
        this.mandateprojects = mandates['Properties'];
        this.copyofmandateprojects = mandates['Properties'];
      }
    });
  }

  getmandateExecutives() {
    if (this.role_type != 1) {
      this._mandateservice.fetchmandateexecutuvesforreassign(this.propertyid, '', '', '', '').subscribe(executives => {
        if (executives['status'] == 'True') {
          this.mandateexecutives = executives['mandateexecutives'];
          this.copymandateexecutives = executives['mandateexecutives'];
        }
      });
    } else {
      this._mandateservice.fetchmandateexecutuvesforreassign(this.mandateProperty_ID, 2, '', '', this.userid).subscribe(executives => {
        if (executives['status'] == 'True') {
          this.mandateexecutives = executives['mandateexecutives'];
          this.copymandateexecutives = executives['mandateexecutives'];
        }
      });
    }
  }

  getleadsdata() {
    if (localStorage.getItem('Role') == '50002') {
      this.rmid = localStorage.getItem('UserId');
    }
    this.filterLoader = true;
    // PriorityDashboardComponent.count = 0;
    this.route.queryParams.subscribe((paramss) => {

      if (this.isRestoredFromSession) {
        this.filterLoader = false;
        this.isRestoredFromSession = false;
        setTimeout(() => {
          sessionStorage.clear();
        }, 3000)
        return;
      }
      console.log(paramss)
      // Updated Using Strategy
      this.allTimevisitedparam = paramss['alltime'];
      this.todaysvisitedparam = paramss['todayvisited'];
      this.yesterdayparam = paramss['yesterdayvisited']
      this.allvisitparam = paramss['allvisits'];
      this.propertyid = paramss['property'];
      this.propertyname = paramss['propname'];
      this.execid = paramss['execid'];
      this.execname = paramss['execname'];
      this.fromdate = paramss['from'];
      this.todate = paramss['to'];
      this.source = paramss['source'];
      this.selectedCategory = paramss['category'];

      setTimeout(() => {
        this.initializeNextActionDateRangePicker();
        this.detailsPageRedirection();
        this.resetScroll();
      }, 0);
      if (this.selectedCategory == undefined || this.selectedCategory == null || this.selectedCategory == '') {
        this.selectedCategory = 'Hot Leads';
      }

      if (this.propertyid) {
        this.propertyfilterview = true;
      } else {
        this.propertyfilterview = false;
      }

      if (this.source == '' || this.source == null || this.source == undefined) {
        this.sourceFilter = false;
      } else {
        this.sourceFilter = true;
      }

      if (this.execid) {
        this.executivefilterview = true;
        if (localStorage.getItem('Role') == '1' || localStorage.getItem('Role') == '2' || this.role_type == '1') {
          this.rmid = this.execid;
        } else {
          this.rmid = localStorage.getItem('UserId');
        }
      } else {
        this.executivefilterview = false;
        if (localStorage.getItem('Role') == '1' || localStorage.getItem('Role') == '2' || this.role_type == 1) {
          this.rmid = "";
        } else {
          this.rmid = localStorage.getItem('UserId');
        }
      }

      if ((this.fromdate == '' || this.fromdate == undefined) || (this.todate == '' || this.todate == undefined)) {
        this.fromdate = '';
        this.todate = '';
      }

      if (this.allTimevisitedparam == '1') {
        this.clicked = false;
        this.clicked1 = true;
        this.clicked2 = false;
        this.clicked3 = false;
        this.filterLoader = false;
        this.fromdate = '';
        this.todate = '';
      } else if (this.allvisitparam == '1') {
        this.filterLoader = true;
        this.clicked = true;
        this.clicked1 = false;
        this.clicked2 = false;
        this.clicked3 = false;
      } else if (this.todaysvisitedparam == '1') {
        this.fromdate = "";
        this.todate = "";
        this.clicked = false;
        this.clicked1 = false;
        this.clicked3 = false;
        this.clicked2 = true;
        this.filterLoader = true;

        var curmonth = this.currentDate.getMonth() + 1;
        var curmonthwithzero = curmonth.toString().padStart(2, "0");
        var curday = this.currentDate.getDate();
        var curdaywithzero = curday.toString().padStart(2, "0");
        this.todaysdate = this.currentDate.getFullYear() + "-" + curmonthwithzero + "-" + curdaywithzero;

        this.fromdate = this.todaysdate;
        this.todate = this.todaysdate;
      } else if (this.yesterdayparam == '1') {
        this.fromdate = "";
        this.todate = "";
        this.clicked = false;
        this.clicked1 = false;
        this.clicked3 = true;
        this.clicked2 = false;
        this.filterLoader = true;
        const yesterday = () => {
          this.currentdateforcompare = new Date();
          this.currentdateforcompare.setDate(this.currentdateforcompare.getDate() - 1);
          return this.currentdateforcompare;
        };
        this.yesterdayDateStore = yesterday().toISOString().split('T')[0];
        this.fromdate = this.yesterdayDateStore;
        this.todate = this.yesterdayDateStore;
        // // Yesterdays Date
      }
      this.batch1trigger();
      this.getPriorityLeads();
    });
  }

  getCategoryLeads(type) {
    this.selectedCategory = type;
    this.router.navigate([], {
      queryParams: {
        category: type
      }, queryParamsHandling: 'merge'
    })
  }

  batch1trigger() {

    if (this.fromdate == "" && this.todate == "" || this.fromdate == undefined && this.todate == undefined) {
      this.datecustomfetch = "Custom";
    } else {
      this.datecustomfetch = this.fromdate + ' - ' + this.todate;
    }

    this.hotleadsCount = 0;
    this.hotvisitsCount = 0;
    this.warmleadsCount = 0;
    this.warmvisitsCount = 0;
    this.coldleadsCount = 0;
    this.coldvisitsCount = 0;
    //here we get follow up overdues count
    var hotleadparam = {
      datefrom: this.fromdate,
      dateto: this.todate,
      statuss: 'active',
      stage: '',
      stagestatus: '',
      propid: this.propertyid,
      executid: this.execid,
      loginuser: this.userid,
      priority: 1,
      ...(this.role_type == 1 ? { teamlead: this.userid } : {})
    }
    this._mandateservice.assignedLeadsCount(hotleadparam).subscribe(compleads => {
      if (compleads['status'] == 'True') {
        this.hotleadsCount = parseInt(compleads.AssignedLeads[0].Uniquee_counts);
      } else {
        this.hotleadsCount = 0;
      }
    });

    //here we get nc overdues count
    var hotvisitparam = {
      datefrom: this.fromdate,
      dateto: this.todate,
      statuss: 'allvisits',
      stage: '',
      stagestatus: '3',
      propid: this.propertyid,
      executid: this.rmid,
      loginuser: this.userid,
      priority: 1,
      source: this.source,
      ...(this.role_type == 1 ? { teamlead: this.userid } : {})
    }
    this._mandateservice.assignedLeadsCount(hotvisitparam).subscribe(compleads => {
      if (compleads['status'] == 'True') {
        this.hotvisitsCount = parseInt(compleads.AssignedLeads[0].Uniquee_counts);
      } else {
        this.hotvisitsCount = 0;
      }
    });

    //here i get the usv fix overdues count
    var warmleadparam = {
      datefrom: this.fromdate,
      dateto: this.todate,
      statuss: 'active',
      stage: '',
      stagestatus: '',
      propid: this.propertyid,
      executid: this.execid,
      loginuser: this.userid,
      priority: 2,
      ...(this.role_type == 1 ? { teamlead: this.userid } : {})
    }
    this._mandateservice.assignedLeadsCount(warmleadparam).subscribe(compleads => {
      if (compleads['status'] == 'True') {
        this.warmleadsCount = parseInt(compleads.AssignedLeads[0].Uniquee_counts);
      } else {
        this.warmleadsCount = 0;
      }
    });

    //here i get the usv done overdues count
    var warmvisitparam = {
      datefrom: this.fromdate,
      dateto: this.todate,
      statuss: 'allvisits',
      stage: '',
      stagestatus: '3',
      propid: this.propertyid,
      executid: this.rmid,
      loginuser: this.userid,
      priority: 2,
      source: this.source,
      ...(this.role_type == 1 ? { teamlead: this.userid } : {})
    }
    this._mandateservice.assignedLeadsCount(warmvisitparam).subscribe(compleads => {
      if (compleads['status'] == 'True') {
        this.warmvisitsCount = parseInt(compleads.AssignedLeads[0].Uniquee_counts);
      } else {
        this.warmvisitsCount = 0;
      }
    });

    //here i get the rsv fix overdues count
    var coldleadparam = {
      datefrom: this.fromdate,
      dateto: this.todate,
      statuss: 'active',
      stage: '',
      stagestatus: '',
      propid: this.propertyid,
      executid: this.execid,
      loginuser: this.userid,
      priority: 3,
      ...(this.role_type == 1 ? { teamlead: this.userid } : {})
    }
    this._mandateservice.assignedLeadsCount(coldleadparam).subscribe(compleads => {
      if (compleads['status'] == 'True') {
        this.coldleadsCount = parseInt(compleads.AssignedLeads[0].Uniquee_counts);
      } else {
        this.coldleadsCount = 0;
      }
    });

    //here i get the rsv done overdues count
    var coldvisitsparam = {
      datefrom: this.fromdate,
      dateto: this.todate,
      statuss: 'allvisits',
      stage: '',
      stagestatus: '3',
      propid: this.propertyid,
      executid: this.rmid,
      loginuser: this.userid,
      priority: 3,
      source: this.source,
      ...(this.role_type == 1 ? { teamlead: this.userid } : {})
    }
    this._mandateservice.assignedLeadsCount(coldvisitsparam).subscribe(compleads => {
      if (compleads['status'] == 'True') {
        this.coldvisitsCount = parseInt(compleads.AssignedLeads[0].Uniquee_counts);
      } else {
        this.coldvisitsCount = 0;
      }
    });
  }

  getPriorityLeads() {
    PriorityDashboardComponent.count = 0;
    this.filterLoader = true;
    let param;
    if (this.selectedCategory == 'Hot Leads' || this.selectedCategory == 'Warm Leads' || this.selectedCategory == 'Cold Leads') {
      let priority;
      if (this.selectedCategory == 'Hot Leads') {
        priority = 1;
      } else if (this.selectedCategory == 'Warm Leads') {
        priority = 2;
      } else if (this.selectedCategory == 'Cold Leads') {
        priority = 3;
      }
      param = {
        limit: 0,
        limitrows: 30,
        datefrom: this.fromdate,
        dateto: this.todate,
        statuss: 'active',
        stage: this.stagevalue,
        stagestatus: this.stagestatusval,
        propid: this.propertyid,
        executid: this.rmid,
        loginuser: this.userid,
        priority: priority,
        source: this.source,
        ...(this.role_type == 1 ? { teamlead: this.userid } : {})
      }
    } else if (this.selectedCategory == 'Hot Visits' || this.selectedCategory == 'Warm Visits' || this.selectedCategory == 'Cold Visits') {
      let priority;
      if (this.selectedCategory == 'Hot Visits') {
        priority = 1;
      } else if (this.selectedCategory == 'Warm Visits') {
        priority = 2;
      } else if (this.selectedCategory == 'Cold Visits') {
        priority = 3;
      }
      param = {
        limit: 0,
        limitrows: 30,
        datefrom: this.fromdate,
        dateto: this.todate,
        statuss: 'allvisits',
        stage: this.stagevalue,
        stagestatus: 3,
        propid: this.propertyid,
        executid: this.rmid,
        loginuser: this.userid,
        priority: priority,
        source: this.source,
        ...(this.role_type == 1 ? { teamlead: this.userid } : {})
      }
    }

    this._mandateservice.assignedLeads(param).subscribe(compleads => {
      this.filterLoader = false;
      if (compleads.status == 'True') {
        this.callerleads = compleads['AssignedLeads'];
      } else {
        this.callerleads = [];
      }
    });
  }

  //property selection filter
  onCheckboxChange(property) {

    PriorityDashboardComponent.count = 0;
    if (property != null || property != '' || property != undefined) {
      this.propertyfilterview = true;
      this.propertyname = property.property_info_name;
      this.propertyid = property.property_idfk;
      this.execid = '';
      this.execname = '';
      $("input[name='executiveFilter']").prop("checked", false);
      if (this.roleid == 1 || this.roleid == 2 || this.role_type == 1) {
        this.getmandateExecutives();
      }
      this.router.navigate([], {
        queryParams: {
          property: this.propertyid,
          propname: this.propertyname,
          team: "",
          execid: '',
          execname: ''
        },
        queryParamsHandling: 'merge',
      });
    } else {
      this.propertyfilterview = false;
      this.propertyname = '';
      this.propertyid = '';
    }

  }

  // Filter projects based on search 
  filterProjects(): void {
    if (this.searchTerm != '') {
      this.mandateprojects = this.copyofmandateprojects.filter(project =>
        project.property_info_name.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    } else {
      this.mandateprojects = this.copyofmandateprojects
    }

  }

  //executives selection  filter
  onCheckboxExecutiveChange() {
    PriorityDashboardComponent.count = 0;
    var checkid = $("input[name='executiveFilter']:checked").map(function () {
      return this.value;
    }).get().join(',');

    let filteredExexIds;
    filteredExexIds = checkid.split(',');

    let filteredExecName;
    filteredExecName = this.copymandateexecutives.filter((da) => filteredExexIds.some((prop) => {
      return prop == da.id
    }));
    filteredExecName = filteredExecName.map((name) => name.name);

    if (filteredExecName != '' || filteredExecName != undefined) {
      this.executivefilterview = true;
      this.execname = filteredExecName;
      this.execid = filteredExexIds;
      this.router.navigate([], {
        queryParams: {
          execid: this.execid,
          execname: this.execname
        },
        queryParamsHandling: 'merge',
      });
    } else {
      this.executivefilterview = false;
      this.execid = '';
      this.execname = '';
    }

  }

  // Filter executives based on search 
  filterExecutive(): void {
    if (this.searchTerm_executive != '') {
      this.mandateexecutives = this.copymandateexecutives.filter(exec =>
        exec.name.toLowerCase().includes(this.searchTerm_executive.toLowerCase())
      );
    } else {
      this.mandateexecutives = this.copymandateexecutives
    }

  }

  //source filter
  onCheckboxChangesource() {
    PriorityDashboardComponent.count = 0;
    var checkid = $("input[name='sourceFilter']:checked").map(function () {
      return this.value;
    }).get().join(',');

    let filteredsourceIds;
    filteredsourceIds = checkid.split(',');

    let sources = filteredsourceIds.map((source) => {
      if (source === "GR - campaign") {
        return "GR - Microsite";
      } else {
        return source;
      }
    });

    if (checkid != '' || checkid != undefined) {
      this.sourceFilter = true;
      this.source = sources.join(',');
      this.router.navigate([], {
        queryParams: {
          source: this.source,
        },
        queryParamsHandling: 'merge',
      });
    } else {
      this.sourceFilter = false;
    }

  }

  // Filter projects based on search 
  filtersource(): void {
    if (this.searchTerm_source != '') {
      this.sourcelist = this.copyofsources.filter(project =>
        project.source.toLowerCase().includes(this.searchTerm_source.toLowerCase())
      );
    } else {
      this.sourcelist = this.copyofsources
    }

  }

  executiveclose() {
    $('#rm_dropdown').dropdown('clear');
    $("input[name='executiveFilter']").prop("checked", false);
    PriorityDashboardComponent.count = 0;
    this.executivefilterview = false;
    this.execid = null;
    this.execname = null
    this.rmid = null;
    this.searchTerm_executive = '';
    this.mandateexecutives = this.copymandateexecutives;
    this.router.navigate([], {
      queryParams: {
        execid: null,
        execname: null
      },
      queryParamsHandling: 'merge',
    });
  }

  propertyclose() {
    $('#project_dropdown').dropdown('clear');
    $("input[name='propFilter']").prop("checked", false);
    this.propertyfilterview = false;
    PriorityDashboardComponent.count = 0;
    this.propertyid = "";
    this.propertyname = "";
    this.stagestatusval = "";
    this.searchTerm = '';
    if (this.roleid == 1 || this.roleid == 2 || this.role_type == 1) {
      this.getmandateExecutives();
    }
    this.mandateprojects = this.copyofmandateprojects;
    this.router.navigate([], {
      queryParams: {
        property: "",
        propname: ""
      },
      queryParamsHandling: 'merge',
    });
  }

  sourceClose() {
    $('#source_dropdown').dropdown('clear');
    $("input[name='sourceFilter']").prop("checked", false);
    this.sourceFilter = false;
    PriorityDashboardComponent.count = 0;
    this.source = "";
    this.searchTerm_source = '';
    this.sourcelist = this.copyofsources;
    this.router.navigate([], {
      queryParams: {
        source: ""
      },
      queryParamsHandling: 'merge',
    });
  }

  loadMoreassignedleads() {
    let limit = PriorityDashboardComponent.count += 30;
    let countLoad;
    let priority;
    console.log('lazy load')
    if (this.selectedCategory == 'Hot Leads') {
      countLoad = this.hotleadsCount;
      priority = 1;
    } else if (this.selectedCategory == 'Hot Visits') {
      priority = 1;
      countLoad = this.hotvisitsCount;
    } else if (this.selectedCategory == 'Warm Leads') {
      priority = 2;
      countLoad = this.warmleadsCount;
    } else if (this.selectedCategory == 'Warm Visits') {
      priority = 2;
      countLoad = this.warmvisitsCount;
    } else if (this.selectedCategory == 'Cold Leads') {
      priority = 3;
      countLoad = this.coldleadsCount;
    } else if (this.selectedCategory == 'Cold Visits') {
      priority = 3;
      countLoad = this.coldvisitsCount;
    }

    let param;
    if (this.selectedCategory == 'Hot Leads' || this.selectedCategory == 'Warm Leads' || this.selectedCategory == 'Cold Leads') {
      param = {
        limit: limit,
        limitrows: 30,
        datefrom: this.fromdate,
        dateto: this.todate,
        statuss: 'active',
        stage: this.stagevalue,
        stagestatus: this.stagestatusval,
        propid: this.propertyid,
        executid: this.rmid,
        loginuser: this.userid,
        priority: priority,
        source: this.source,
        ...(this.role_type == 1 ? { teamlead: this.userid } : {})
      }
    } else if (this.selectedCategory == 'Hot Visits' || this.selectedCategory == 'Warm Visits' || this.selectedCategory == 'Cold Visits') {
      param = {
        limit: limit,
        limitrows: 30,
        datefrom: this.fromdate,
        dateto: this.todate,
        statuss: 'allvisits',
        stage: this.stagevalue,
        stagestatus: 3,
        propid: this.propertyid,
        executid: this.rmid,
        loginuser: this.userid,
        priority: priority,
        source: this.source,
        ...(this.role_type == 1 ? { teamlead: this.userid } : {})
      }
    }
    console.log(this.callerleads.length, countLoad)
    if (this.callerleads.length < countLoad) {
      this.filterLoader = true;
      this._mandateservice.assignedLeads(param).subscribe(compleads => {
        this.filterLoader = false;
        this.callerleads = this.callerleads.concat(compleads['AssignedLeads']);
      });
    }
  }

  recordingList(lead) {
    this.calledLead = lead;
    this.selectedRecordExec = this.calledLead.ExecId;
    $('#call_record_modal_detail').click();
    this.getRecordListByLead();
  }

  getRecordListByLead() {
    let param = {
      number: this.calledLead.number,
      execid: this.selectedRecordExec,
      loginid: this.userid,
      role_type: this.role_type,
    }
    this.filterLoader = true;
    this._sharedservice.getAllCalls(param).subscribe({
      next: (resp) => {
        this.filterLoader = false;
        this.onRecordExecList = resp.executives;
        this.audioList = resp.success;
      },
      error: (err) => {
        this.filterLoader = false;
        this.audioList = [];
        this.onRecordExecList = [];
        console.log('Something issue from API end', err)
      }
    })
  }

  getexecutiveId(exec) {
    this.selectedRecordExec = exec.Exec_IDFK;
    this.getRecordListByLead();
  }

  backToWelcome() {
    $('.modal-backdrop').closest('div').remove();
    this.router.navigate(['/login']);
  }

  logout() {
    localStorage.clear();
    sessionStorage.clear();
    setTimeout(() => this.backToWelcome(), 1000);
  }

  triggerCall(lead) {
    let number = lead.number.toString().trim();

    if (number.startsWith('+')) {
      number = number.substring(1);
    }

    const mobileRegex = /^(?:[0-9]{10}|91[0-9]{10})$/;

    if (!mobileRegex.test(number)) {
      swal({
        title: 'Invalid Mobile Number',
        html: `The mobile number <b>${lead.number}</b> is not valid`,
        type: 'error',
        timer: 3000,
        showConfirmButton: false
      });
      return false;
    }

    this.calledLead = lead;
    localStorage.setItem('calledLead', JSON.stringify(lead));
    localStorage.setItem('callerTriggeredPlace', 'mandate');
    let currentDate = new Date();
    //date
    let year = currentDate.getFullYear();
    let month = String(currentDate.getMonth() + 1).padStart(2, '0');
    let day = String(currentDate.getDate()).padStart(2, '0');
    //time
    let hours = currentDate.getHours();
    let minutes = currentDate.getMinutes();
    let seconds = currentDate.getSeconds();

    let formattedDateTime = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    if (this.roleid != 50001 && this.roleid != 50002) {
      this.copyToClipboard(lead.number);
    }
    swal({
      title: 'Initiate Outbound Call',
      html: `Do you want to place a call to <br><stronsg>${lead.CustomerName}</strong> (${((lead.Leadphase != 'Fresh' || (lead.Leadphase == 'Fresh' && lead.followupreason == 8) || this.roleid == 1 || this.roleid == 2) ? lead.number : 'xxxxxxxxxx')})`,
      type: 'warning',
      confirmButtonText: "Call",
      cancelButtonText: "Cancel",
      showConfirmButton: true,
      showCancelButton: true,
      allowOutsideClick: false
    }).then((val) => {
      this.filterLoader = true;
      if (val.value == true) {
        const cleanedNumber = lead.number.startsWith('91') && lead.number.length > 10 ? lead.number.slice(2) : lead.number;
        let param = {
          execid: this.userid,
          number: cleanedNumber,
          leadid: lead.LeadID,
          starttime: formattedDateTime,
          modeofcall: 'Desktop-mandate',
          rmid: lead.ExecId
        }
        this._sharedservice.postTriggerCall(param).subscribe((resp) => {
          this.filterLoader = false;
          if (resp.status == 'success') {
            this._sharedservice.setOnCallSelection('oncall')
          } else {
            swal({
              title: 'Call Not Connected',
              html: `The call could not be completed to <br><stronsg>${lead.CustomerName}</strong> (${lead.number}) Please try again later.`,
              type: 'error',
              timer: 3000,
              showConfirmButton: false,
              showCancelButton: false
            });
          }
        });
      } else {
        this.filterLoader = false;
      }
    })
  }

  copyToClipboard(text) {
    if ((navigator as any).clipboard) {
      (navigator as any).clipboard.writeText(text).then(() => {
        console.log('Number copied to clipboard!');
      }).catch(() => {
        console.log('Failed to copy number.');
      });
    }
  }

  refresh() {
    this.propertyid = '';
    this.propertyname = '';
    this.source = '';
    this.execid = '';
    this.execname = '';
    this.router.navigate(['/priority-dashboard'], {
      queryParams: {
        alltime: 1,
        from: '',
        to: '',
        dashtype: 'dashboard',
        category: this.selectedCategory
      }
    });
  }

  resetScroll() {
    if (this.scrollContainer) {
      this.scrollContainer.nativeElement.scrollTop = 0;
    }
  }

  initializeNextActionDateRangePicker() {
    const cb = (start: moment.Moment, end: moment.Moment) => {
      if (start && end) {
        $('#nextActionDates span').html(start.format('MMMM D, YYYY') + ' - ' + end.format('MMMM D, YYYY'));
        if (end.hours() === 0 && end.minutes() === 0 && end.seconds() === 0) {
          end = end.endOf('day');
          $(this).data('daterangepicker').setEndDate(end);
        }
      } else {
        $('#nextActionDates span').html('Select Date Range');
      }
      if (start && end) {
        const diffInDays = end.diff(start, 'days');
        if (diffInDays <= 30) {
          this.fromdate = start.format('YYYY-MM-DD');
          this.todate = end.format('YYYY-MM-DD');
          this.router.navigate(['/priority-dashboard'], {
            queryParams: {
              allvisits: 1,
              from: this.fromdate,
              to: this.todate,
              dashtype: 'dashboard',
              category: this.selectedCategory,
              propname: this.propertyname,
              property: this.propertyid,
              execid: this.execid,
              execname: this.execname,
              source: this.source
            }
          });
        } else {
          swal({
            title: 'Please Select the date range between a Month',
            type: 'info',
            showConfirmButton: false,
            timer: 2000
          }).then(() => {
            this.fromdate = '';
            this.todate = '';
            start = null;
            end = null;
            this.nextActionStart = null;
            this.nextActionEnd = null;
          })
        }
      } else {
      }
    };
    // Retrieve the date range from the URL query params (if any)
    const urlParams = new URLSearchParams(window.location.search);
    const fromDate = urlParams.get('from');
    const toDate = urlParams.get('to');
    // Initialize start and end dates based on URL parameters or default values
    let startDate = fromDate ? moment(fromDate) : moment().startOf('day');
    let endDate = toDate ? moment(toDate) : moment().endOf('day');

    if (fromDate) {
      startDate = moment(fromDate + ' ', 'YYYY-MM-DD');
    }

    if (toDate) {
      endDate = moment(toDate + ' ', 'YYYY-MM-DD');
    }

    $('#nextActionDates').daterangepicker({
      startDate: startDate || moment().startOf('day'),
      endDate: endDate || moment().startOf('day'),
      // maxDate: new Date(),
      showDropdowns: false,
      timePicker: false,
      timePickerIncrement: 1,
      locale: {
        format: 'MMMM D, YYYY h:mm A'
      },
      autoApply: true,
    }, cb);
    cb(this.nextActionStart, this.nextActionEnd);
  }

  detailsPageRedirection() {
    localStorage.setItem('backLocation', 'overdues');
  }

  redirectTo(lead) {
    let dateFilterType = 'custom';

    if (this.clicked1) dateFilterType = 'today';
    else if (this.clicked2) dateFilterType = 'yesterday';
    else if (this.clicked3) dateFilterType = 'last7';

    localStorage.setItem('backLocation', '');
    // save data
    this._sharedservice.leads = this.callerleads;
    this._sharedservice.page = PriorityDashboardComponent.count;
    this._sharedservice.scrollTop = this.scrollContainer.nativeElement.scrollTop;
    this._sharedservice.hasState = true;

    const state = {
      category: this.selectedCategory,
      fromdate: this.fromdate,
      todate: this.todate,
      execid: this.execid,
      execname: this.execname,
      propertyid: this.propertyid,
      propertyname: this.propertyname,
      source: this.source,
      page: PriorityDashboardComponent.count,
      scrollTop: this.scrollContainer.nativeElement.scrollTop,
      leads: this.callerleads,
      dateFilterType
    };

    sessionStorage.setItem('overdues_state', JSON.stringify(state));

    this.router.navigate([
      '/mandate-customers',
      lead.LeadID,
      lead.ExecId,
      0,
      'mandate',
      lead.propertyid
    ]);
  }

}
