import { DatePipe } from '@angular/common';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { mandateservice } from '../../mandate.service';
import { sharedservice } from '../../shared.service';
import * as moment from 'moment';

declare var $: any;
declare var swal: any;

@Component({
  selector: 'app-weekplan-dashboard',
  templateUrl: './weekplan-dashboard.component.html',
  styleUrls: ['./weekplan-dashboard.component.css']
})
export class WeekplanDashboardComponent implements OnInit {

  public clicked: boolean = false;
  public clicked1: boolean = false;
  public clicked2: boolean = false;
  public clicked3: boolean = false;

  filterLoader: boolean = true;
  private isCountdownInitialized: boolean;
  routeparams: any;
  fromdate: any;
  todate: any;
  rmid: any;
  execid: any;
  execname: any;
  propertyid: any;
  propertyname: any;
  static count: number;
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
  source: any;
  sourcelist: any;
  copyofsources: any;
  searchTerm_source: string = '';
  sourceFilter: boolean = false;
  isSidebarHovered: boolean = false;
  private hoverSubscription: Subscription;
  executivefilterview: boolean = false;
  @ViewChild('scrollContainer') scrollContainer: ElementRef;
  username: any;
  mandateProperty_ID: any;
  currentDate = new Date();
  todaysdate: any;
  calledLead: any;
  selectedRecordExec: any;
  audioList: any;
  onRecordExecList: any;
  isRestoredFromSession = false;
  callOption: any;
  weekdatecustomfetch: any;
  planOverdue: any;
  isLoading: boolean = false;
  selectedPlanDate: any;
  isFuture: boolean = false;
  selectedPlanStage: any;
  selectedPlanStatus: any;
  plannedOverdueListingData: any;
  private isWeekDatePickerInitialized = false;
  weeknextActionStart: moment.Moment | null = null;
  weeknextActionEnd: moment.Moment | null = null;
  roleTeam: any = '';
  currentdateforcompare = new Date();
  todaysvisitedparam: any;
  yesterdaysvisitedparam: any;
  allvisitparam: any;
  yesterdayDateStore: any;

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
      this.getmandateExecutives()
    }
    const savedState = sessionStorage.getItem('weekplan_dash_state');
    console.log(savedState)
    if (savedState) {
      const state = JSON.parse(savedState);
      this.isRestoredFromSession = true;
      this.execid = state.execid;
      this.rmid = state.execid;
      this.execname = state.execname
      this.propertyid = state.propertyid;
      this.propertyname = state.propertyname

      if (this.propertyid) {
        this.propertyfilterview = true;
      } else {
        this.propertyfilterview = false;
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

      WeekplanDashboardComponent.count = state.page;

      setTimeout(() => {
        this.scrollContainer.nativeElement.scrollTop = state.scrollTop;
      }, 0);
      this.filterLoader = false;
      // 🔴 IMPORTANT
    }

    this.getleadsdata();
  }

  setSelectedPlanDateByToday() {
    const todayDay = moment().day();
    $('.add_class').removeClass("active");
    if (todayDay == 0 || todayDay == 6) {
      this.selectedPlanDate = 'weekend';
    } else {
      this.selectedPlanDate = 'weekdays';
    }
    console.log(this.selectedPlanDate)
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.initializeWeekplanNextActionDateRangePicker();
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
      this._mandateservice.fetchmandateexecutuvesforreassign(this.propertyid, '', '', this.roleTeam, '').subscribe(executives => {
        if (executives['status'] == 'True') {
          this.mandateexecutives = executives['mandateexecutives'];
          this.copymandateexecutives = executives['mandateexecutives'];
        }
      });
    } else {
      this._mandateservice.fetchmandateexecutuvesforreassign(this.mandateProperty_ID, 2, '', this.roleTeam, this.userid).subscribe(executives => {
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
    // WeekplanDashboardComponent.count = 0;
    this.route.queryParams.subscribe((paramss) => {
      this.filterLoader = true;

      if (this.isRestoredFromSession) {
        this.filterLoader = false;
        this.isRestoredFromSession = false;
        setTimeout(() => {
          sessionStorage.clear();
        }, 3000)
        return;
      }

      // Updated Using Strategy
      this.todaysvisitedparam = paramss['todayvisited'];
      this.yesterdaysvisitedparam = paramss['yesterdayvisited'];
      this.allvisitparam = paramss['allvisits'];
      this.propertyid = paramss['property'];
      this.propertyname = paramss['propname'];
      this.execid = paramss['execid'];
      this.execname = paramss['execname'];
      this.fromdate = paramss['from'];
      this.todate = paramss['to'];
      this.source = paramss['source'];
      this.selectedPlanStage = paramss['stage'];
      this.roleTeam = paramss['role'];

      setTimeout(() => {
        this.detailsPageRedirection();
        this.initializeWeekplanNextActionDateRangePicker();
        this.resetScroll();
      }, 0);

      if (this.propertyid) {
        this.propertyfilterview = true;
      } else {
        this.propertyfilterview = false;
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
        this.setSelectedPlanDateByToday();
      } else {
        this.selectedPlanStage = this.selectedPlanStage;
      }

      if (this.todaysvisitedparam == '1') {
        this.fromdate = "";
        this.todate = "";
        this.clicked = false;
        this.clicked1 = true;
        this.clicked2 = false;
        this.clicked3 = false;
        this.filterLoader = true;
        var curmonth = this.currentDate.getMonth() + 1;
        var curmonthwithzero = curmonth.toString().padStart(2, "0");
        var curday = this.currentDate.getDate();
        var curdaywithzero = curday.toString().padStart(2, "0");
        this.todaysdate = this.currentDate.getFullYear() + "-" + curmonthwithzero + "-" + curdaywithzero;
        const todayDay = moment().day();
        $('.add_class').removeClass("active");
        if (todayDay == 0 || todayDay == 6) {
          this.selectedPlanDate = 'weekend';
          $('.weekend_section').addClass('active');
        } else {
          this.selectedPlanDate = 'weekdays';
          $('.weekdays_section').addClass('active');
        }
        this.fromdate = this.todaysdate;
        this.todate = this.todaysdate;
        this.weekdatecustomfetch = this.fromdate + ' / ' + this.todate;
      } else if (this.yesterdaysvisitedparam == '1') {
        // Yesterdays Date
        const yesterday = () => {
          this.currentdateforcompare = new Date();
          this.currentdateforcompare.setDate(this.currentdateforcompare.getDate() - 1);
          return this.currentdateforcompare;
        };
        this.yesterdayDateStore = yesterday().toISOString().split('T')[0];
        // // Yesterdays Date
        this.fromdate = "";
        this.todate = "";
        this.clicked = false;
        this.clicked1 = false;
        this.clicked3 = false;
        this.clicked2 = true;
        this.filterLoader = true;
        this.fromdate = this.yesterdayDateStore;
        this.todate = this.yesterdayDateStore;
        this.filterLoader = true;
        const yesterdayDay = moment().subtract(1, 'days').day();
        console.log(yesterdayDay)
        $('.add_class').removeClass("active");
        if (yesterdayDay == 0 || yesterdayDay == 6) {
          setTimeout(() => {
            this.selectedPlanDate = 'weekend';
            $('.weekend_section').addClass('active');
          }, 0)
        } else {
          setTimeout(() => {
            this.selectedPlanDate = 'weekdays';
            $('.weekdays_section').addClass('active');
          }, 0)
        }
        this.weekdatecustomfetch = this.fromdate + ' / ' + this.todate;
      } else if (this.allvisitparam == '1') {
        this.filterLoader = true;
        this.clicked = true;
        this.clicked1 = false;
        this.clicked2 = false;
        this.clicked3 = false;
        $('.add_class').removeClass("active");
        if (this.selectedPlanDate == 'weekend') {
          $('.weekend_section').addClass('active');
        } else if (this.selectedPlanDate == 'weekdays') {
          $('.weekdays_section').addClass('active');
        }
        this.weekdatecustomfetch = this.fromdate + ' / ' + this.todate;
      }

      let targetDate = new Date(this.todate);
      let currentdateforcompare = new Date();
      targetDate.setHours(0, 0, 0, 0);
      currentdateforcompare.setHours(0, 0, 0, 0);
      this.isFuture = targetDate >= currentdateforcompare;
      
      setTimeout(() => {
        this.initializeWeekplanNextActionDateRangePicker();
      }, 0);
      this.getAllOverduePlansCounts();

    });
  }

  //property selection filter
  onCheckboxChange(property) {

    WeekplanDashboardComponent.count = 0;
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
    WeekplanDashboardComponent.count = 0;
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

  executiveclose() {
    $('#rm_dropdown').dropdown('clear');
    $("input[name='executiveFilter']").prop("checked", false);
    WeekplanDashboardComponent.count = 0;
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
    WeekplanDashboardComponent.count = 0;
    this.propertyid = "";
    this.propertyname = "";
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

  planRefresh() {
    this.propertyid = '';
    this.propertyname = '';
    this.execid = '';
    this.execname = '';
    this.router.navigate(['/weekplan-dashboard'], {
      queryParams: {
        todayvisited: 1,
        from: '',
        to: '',
        dashtype: 'dashboard',
      }
    });
  }

  triggerCall(lead) {
    let number = lead.cust_number.toString().trim();

    if (number.startsWith('+')) {
      number = number.substring(1);
    }

    const mobileRegex = /^(?:[0-9]{10}|91[0-9]{10})$/;

    if (!mobileRegex.test(number)) {
      swal({
        title: 'Invalid Mobile Number',
        html: `The mobile number <b>${lead.cust_number}</b> is not valid`,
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
      this.copyToClipboard(lead.cust_number);
    }
    swal({
      title: 'Initiate Outbound Call',
      html: `Do you want to place a call to <br><stronsg>${lead.CustomerName}</strong> (${((lead.Leadphase != 'Fresh' || (lead.Leadphase == 'Fresh' && lead.followupreason == 8) || this.roleid == 1 || this.roleid == 2) ? lead.cust_number : 'xxxxxxxxxx')})`,
      type: 'warning',
      confirmButtonText: "Call",
      cancelButtonText: "Cancel",
      showConfirmButton: true,
      showCancelButton: true,
      allowOutsideClick: false
    }).then((val) => {
      this.filterLoader = true;
      if (val.value == true) {
        const cleanedNumber = lead.cust_number.startsWith('91') && lead.cust_number.length > 10 ? lead.cust_number.slice(2) : lead.cust_number;
        let param = {
          execid: this.userid,
          number: cleanedNumber,
          leadid: lead.lead_id,
          starttime: formattedDateTime,
          modeofcall: 'Desktop-mandate',
          rmid: lead.exec_id
        }
        this._sharedservice.postTriggerCall(param).subscribe((resp) => {
          this.filterLoader = false;
          if (resp.status == 'success') {
            this._sharedservice.setOnCallSelection('oncall')
          } else {
            swal({
              title: 'Call Not Connected',
              html: `The call could not be completed to <br><stronsg>${lead.cust_name}</strong> (${lead.cust_number}) Please try again later.`,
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

  resetScroll() {
    if (this.scrollContainer) {
      this.scrollContainer.nativeElement.scrollTop = 0;
    }
  }

  detailsPageRedirection() {
    localStorage.setItem('backLocation', 'scheduled');
  }

  recordingList(lead) {
    this.calledLead = lead;
    this.selectedRecordExec = this.calledLead.exec_id;
    $('#call_record_modal_detail').click();
    this.getRecordListByLead();
  }

  getRecordListByLead() {
    let param = {
      number: this.calledLead.cust_number,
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

  redirectTo(lead) {
    // save data
    this._sharedservice.leads = this.plannedOverdueListingData;
    this._sharedservice.page = WeekplanDashboardComponent.count;
    this._sharedservice.scrollTop = this.scrollContainer.nativeElement.scrollTop;
    this._sharedservice.hasState = true;
    localStorage.setItem('backLocation', '');
    const state = {
      execid: this.execid,
      execname: this.execname,
      propertyid: this.propertyid,
      propertyname: this.propertyname,
      page: WeekplanDashboardComponent.count,
      scrollTop: this.scrollContainer.nativeElement.scrollTop,
      leads: this.plannedOverdueListingData,
    };

    sessionStorage.setItem('weekplan_dash_state', JSON.stringify(state));

    this.router.navigate([
      '/mandate-customers',
      lead.lead_id,
      lead.exec_id,
      0,
      'mandate',
      lead.property_id
    ]);
  }

  getAllOverduePlansCounts() {
    this.isLoading = true;
    let planType;
    if (this.selectedPlanDate == 'weekend') {
      planType = 2;
    } else if (this.selectedPlanDate == 'weekdays') {
      planType = 1
    }
    let param = {
      fromdate: this.fromdate,
      todate: this.todate,
      execid: this.execid,
      loginid: this.userid,
      plan: planType,
      propid: this.propertyid
    }
    this._mandateservice.getAllDashPlansCounts(param).subscribe({
      next: (resp) => {
        this.isLoading = false;
        if (resp.status == 'True') {
          let planOverdue = resp.result;
          this.planOverdue = planOverdue.map(plan => ({
            ...plan,
            backgroundColor: this.getStageColor(plan.lead_stage),
            textColor: this.getStageTextColor(plan.lead_stage)
          }));
          if (this.planOverdue && this.planOverdue.length > 0) {
            this.getAllPlannedOverduesListing(this.planOverdue[0].lead_stage, 'totalplanned');
          }
        } else {
          this.isLoading = false;
          this.filterLoader = false;
          this.planOverdue = [];
          this.plannedOverdueListingData = []
        }
      }, error: (err) => {
        this.isLoading = false;
        this.filterLoader = false;
        this.planOverdue = [];
      }
    })
  }

  getStageColor(stage: string): string {
    switch (stage) {
      case 'USV': return '#E5F7FF';
      case 'RSV': return '#AFE3F9';
      case 'FN': return '#E5F7FF';
    }
  }

  getStageTextColor(stage: string): string {
    switch (stage) {
      case 'USV': return '#005B82';
      case 'RSV': return '#00405C';
      case 'FN': return '#005B82';
    }
  }

  getAllPlannedOverduesListing(stage, status) {
    let planType;
    if (this.selectedPlanDate == 'weekend') {
      planType = 2;
    } else if (this.selectedPlanDate == 'weekdays') {
      planType = 1
    }
    this.selectedPlanStage = stage;
    this.selectedPlanStatus = status;
    let param = {
      fromdate: this.fromdate,
      todate: this.todate,
      execid: this.execid,
      loginid: this.userid,
      plan: planType,
      lead_stage: stage,
      status: status,
      propid: this.propertyid
    }
    this.filterLoader = true;
    this._mandateservice.getPlanedOverduesList(param).subscribe((resp) => {
      this.filterLoader = false;
      if (resp.status == 'True') {
        this.plannedOverdueListingData = resp.result;
      } else {
        this.plannedOverdueListingData = [];
      }
    })
  }

  propchange(vals) {
    this.filterLoader = true;
    if (vals.target.value == 'all') {
      this.propertyid = "";
      this.propertyname = "";
      this.router.navigate([], {
        queryParams: {
          property: "",
          propname: "",
        },
        queryParamsHandling: 'merge',
      });
    } else {
      this.propertyid = vals.target.value;
      this.propertyname = vals.target.options[vals.target.options.selectedIndex].text;
      this.router.navigate([], {
        queryParams: {
          property: this.propertyid,
          propname: vals.target.options[vals.target.options.selectedIndex].text,
          execid: '',
          execname: '',
        },
        queryParamsHandling: 'merge',
      });
    }
  }

  rolechange(vals) {
    WeekplanDashboardComponent.count = 0;
    this.filterLoader = true;
    if (vals.target.value == 'all') {
      this.roleTeam = "";
      this.router.navigate([], {
        queryParams: {
          role: '',
        },
        queryParamsHandling: 'merge',
      });
      this.filterLoader = false;
    } else if (vals.target.value) {
      this.roleTeam = vals.target.value;
      this.router.navigate([], {
        queryParams: {
          role: this.roleTeam
        },
        queryParamsHandling: 'merge',
      });
    }
    this.getmandateExecutives();
  }

  rmchange(vals) {
    WeekplanDashboardComponent.count = 0;
    this.filterLoader = true;
    if (vals.target.value == 'all') {
      this.execid = "";
      this.execname = "";
      this.router.navigate([], {
        queryParams: {
          execid: '',
          execname: ""
        },
        queryParamsHandling: 'merge',
      });
      this.filterLoader = false;
    } else if (vals.target.value) {
      this.execid = vals.target.value;
      this.rmid = this.execid;
      this.execname = vals.target.options[vals.target.options.selectedIndex].text;
      this.router.navigate([], {
        queryParams: {
          execid: this.execid,
          execname: this.execname
        },
        queryParamsHandling: 'merge',
      });
    }
  }

  loadmoreForPlan() { }

  //this is triggered when custom is clicked to select the dates.
  initializeWeekplanNextActionDateRangePicker() {
    const cb = (start: moment.Moment, end: moment.Moment) => {
      const pickerElement = $('#weeknextActionDates');
      if (start && end) {
        pickerElement.find('span').html(start.format('MMMM D, YYYY') + ' - ' + end.format('MMMM D, YYYY'));
      } else {
        pickerElement.find('span').html('Select Date Range');
      }
      if (start && end) {
        this.fromdate = start.format('YYYY-MM-DD');
        this.todate = end.format('YYYY-MM-DD');
        this.weekdatecustomfetch = this.fromdate + ' / ' + this.todate;
        let targetDate = new Date(this.todate);
        let currentdateforcompare = new Date();
        // if (targetDate < currentdateforcompare) {
        //   this.isFuture = false;
        // } else {
        //   this.isFuture = true;
        // }
        this.router.navigate([], {
          queryParams: {
            allvisits: 1,
            from: this.fromdate,
            to: this.todate,
            property: this.propertyid,
            propname: this.propertyname,
            role: this.roleTeam,
            execid: this.execid,
            execname: this.execname,
            type: this.selectedPlanStage

          },
        });
        if (this.isWeekDatePickerInitialized) {
          this.getAllOverduePlansCounts();
        }
      }
      this.isWeekDatePickerInitialized = true;
    };

    // Retrieve the date range from the URL query params (if any)
    const urlParams = new URLSearchParams(window.location.search);
    const fromDate = urlParams.get('from');
    const toDate = urlParams.get('to');

    // Initialize start and end dates based on URL parameters or default values
    let startDate = fromDate ? moment(fromDate) : null;
    let endDate = toDate ? moment(toDate) : null;
    if (this.selectedPlanDate == 'weekend')
      $('#weeknextActionDates').daterangepicker({
        startDate: startDate || moment().startOf('hour'),
        endDate: endDate || moment().startOf('hour'),
        showDropdowns: true,
        minYear: 1901,
        maxYear: parseInt(moment().format('YYYY'), 10),
        locale: {
          format: 'MMMM D'  // Date format without time (e.g., January 22)
        },
        autoApply: true,
        isInvalidDate: function (date) {
          // Disable weekdays (Monday to Friday), only allow weekends (Saturday and Sunday)
          return date.day() >= 1 && date.day() <= 5;  // Disable Monday (1) to Friday (5)
        }
      }, cb);
    else if (this.selectedPlanDate == 'weekdays') {
      $('#weeknextActionDates').daterangepicker({
        startDate: startDate || moment().startOf('hour'),
        endDate: endDate || moment().startOf('hour'),
        showDropdowns: true,
        minYear: 1901,
        maxYear: parseInt(moment().format('YYYY'), 10),
        locale: {
          format: 'MMMM D'  // Date format without time (e.g., January 22)
        },
        autoApply: true,
        isInvalidDate: function (date) {
          // Disable weekends (Saturday and Sunday), only allow weekdays (Monday to Friday)
          return date.day() === 0 || date.day() === 6;  // Disable Sunday (0) and Saturday (6)
        }
      }, cb);
    }
    // Trigger the callback function with the initial dates
    cb(this.weeknextActionStart, this.weeknextActionEnd);
  }

  planSelectedTime(type) {
    this.selectedPlanDate = type;
    $('.add_class').removeClass("active");

    setTimeout(() => {
      if (this.selectedPlanDate == 'weekend') {
        setTimeout(() => {
          $('.weekend_section').addClass('active');
        }, 0);

        const getCurrentWeekWeekend = () => {
          const today = new Date();
          const currentDay = today.getDay(); // 0=Sun, 1=Mon...6=Sat
          let saturdayDate, sundayDate;
          let diffToSaturday;

          if (currentDay == 0) {
            // Today is Sunday → this week's Saturday was yesterday
            diffToSaturday = -1;
          } else if (currentDay == 6) {
            // Today is Saturday → diff is 0
            diffToSaturday = 0;
          } else {
            // Today is Monday(1) to Friday(5) → forward to this week's Saturday
            diffToSaturday = 6 - currentDay; // ✅ positive, go forward
          }

          saturdayDate = new Date(today);
          saturdayDate.setDate(today.getDate() + diffToSaturday); // ✅ + not -
          sundayDate = new Date(saturdayDate);
          sundayDate.setDate(saturdayDate.getDate() + 1);

          const saturdayFormatted = saturdayDate.getFullYear() + "-" + (saturdayDate.getMonth() + 1).toString().padStart(2, "0") + "-" + saturdayDate.getDate().toString().padStart(2, "0");
          const sundayFormatted = sundayDate.getFullYear() + "-" + (sundayDate.getMonth() + 1).toString().padStart(2, "0") + "-" + sundayDate.getDate().toString().padStart(2, "0");
          return { saturday: saturdayFormatted, sunday: sundayFormatted };
        };

        const weekend = getCurrentWeekWeekend();
        this.fromdate = weekend.saturday;
        this.todate = weekend.sunday;
        this.fromdate = this.fromdate;  // ✅ set for datepicker
        this.todate = this.todate;      // ✅ set for datepicker
        this.weekdatecustomfetch = this.fromdate + ' / ' + this.todate;

      } else if (this.selectedPlanDate == 'weekdays') {
        setTimeout(() => {
          $('.weekend_section').removeClass('active');
          $('.weekdays_section').addClass('active');
        }, 0);

        const getCurrentWeekWeekdays = () => {
          const today = new Date(); // ✅ always fresh today's date
          const currentDay = today.getDay();
          let fromDate, toDate;
          let diffToMonday;

          if (currentDay == 0) {
            // Today is Sunday → this week's Monday is tomorrow
            diffToMonday = 1;
          } else if (currentDay == 6) {
            // Today is Saturday → this week's Monday was 5 days ago
            diffToMonday = -5;
          } else {
            // Today is Monday(1) to Friday(5) → go back to this week's Monday
            diffToMonday = -(currentDay - 1); // ✅ negative, go back
          }

          fromDate = new Date(today);
          fromDate.setDate(today.getDate() + diffToMonday); // ✅ + not -
          toDate = new Date(fromDate);
          toDate.setDate(fromDate.getDate() + 4); // ✅ Friday

          const fromDateFormatted = fromDate.getFullYear() + "-" + (fromDate.getMonth() + 1).toString().padStart(2, "0") + "-" + fromDate.getDate().toString().padStart(2, "0");
          const toDateFormatted = toDate.getFullYear() + "-" + (toDate.getMonth() + 1).toString().padStart(2, "0") + "-" + toDate.getDate().toString().padStart(2, "0");
          return { from: fromDateFormatted, to: toDateFormatted };
        };

        const weekdays = getCurrentWeekWeekdays();
        this.fromdate = weekdays.from;
        this.todate = weekdays.to;
        this.fromdate = this.fromdate;  // ✅ set for datepicker
        this.todate = this.todate;      // ✅ set for datepicker
        this.weekdatecustomfetch = this.fromdate + ' / ' + this.todate;
      }

      // ✅ Init datepicker with correct dates
      setTimeout(() => {
        this.initializeWeekplanNextActionDateRangePicker();
        // this.getAllOverduePlansCounts();
        this.router.navigate([], {
          queryParams: {
            allvisits: 1,
            stage: type,
            from: this.fromdate,
            to: this.todate
          }
        });
      }, 0);

    }, 0);

  }

}

// planRefresh() {
//   this.planSelectedTime('weekend');
// }

// planSelectedTime(type) {
//   this.selectedPlanDate = type;
//   $('.add_class').removeClass("active");
//   setTimeout(() => {
//     if (this.selectedPlanDate == 'weekend') {
//       setTimeout(() => {
//         $('.weekend_section').addClass('active');
//       }, 0)
//       var curmonth = this.currentdateforcompare.getMonth() + 1;
//       var curmonthwithzero = curmonth.toString().padStart(2, "0");
//       var curday = this.currentdateforcompare.getDate();
//       var curdaywithzero = curday.toString().padStart(2, "0");
//       const getCurrentWeekWeekend = () => {
//         const currentDay = this.currentdateforcompare.getDay();
//         let saturdayDate, sundayDate;

//         // Calculate the previous week's Saturday and Sunday
//         let diffToSaturday;
//         if (currentDay === 0) {
//           // Today is Sunday → Saturday was yesterday
//           diffToSaturday = -1;
//         } else if (currentDay == 6) {
//           // Today is Saturday → diff is 0
//           diffToSaturday = 0;
//         } else {
//           // Today is Monday(1) to Friday(5) → next Saturday
//           diffToSaturday = 6 - currentDay; // ✅ forward to this week's Saturday
//         }
//         saturdayDate = new Date(this.currentdateforcompare);
//         saturdayDate.setDate(this.currentdateforcompare.getDate() - diffToSaturday);
//         sundayDate = new Date(saturdayDate);
//         sundayDate.setDate(saturdayDate.getDate() + 1)
//         const saturdayFormatted = saturdayDate.getFullYear() + "-" + (saturdayDate.getMonth() + 1).toString().padStart(2, "0") + "-" + saturdayDate.getDate().toString().padStart(2, "0");
//         const sundayFormatted = sundayDate.getFullYear() + "-" + (sundayDate.getMonth() + 1).toString().padStart(2, "0") + "-" + sundayDate.getDate().toString().padStart(2, "0");
//         return { saturday: saturdayFormatted, sunday: sundayFormatted };
//       };
//       const weekend = getCurrentWeekWeekend();
//       this.fromdate = weekend.saturday;
//       this.todate = weekend.sunday;
//       this.weekdatecustomfetch = this.fromdate + ' / ' + this.todate;
//     } else if (this.selectedPlanDate == 'weekdays') {
//       setTimeout(() => {
//         $('.weekdays_section').addClass('active');
//       }, 0)
//       var curmonth = this.currentdateforcompare.getMonth() + 1;
//       var curmonthwithzero = curmonth.toString().padStart(2, "0");
//       var curday = this.currentdateforcompare.getDate();
//       var curdaywithzero = curday.toString().padStart(2, "0");
//       const getCurrentWeekWeekdays = () => {
//         const currentDay = this.currentdateforcompare.getDay();
//         let fromDate, toDate;
//         let diffToMonday;
//         if (currentDay === 0) {
//           // Today is Sunday → Monday is tomorrow
//           diffToMonday = 1;
//         } else if (currentDay === 6) {
//           // Today is Saturday → Monday was 5 days ago
//           diffToMonday = -5;
//         } else {
//           // Today is Monday(1) to Friday(5) → go back to Monday
//           diffToMonday = -(currentDay - 1); // ✅ current week's Monday
//         }
//         fromDate = new Date(this.currentdateforcompare);
//         fromDate.setDate(this.currentdateforcompare.getDate() - diffToMonday);
//         // Calculate Friday of the previous week
//         toDate = new Date(fromDate);
//         toDate.setDate(fromDate.getDate() + 4);

//         // Store the date range (previous week's Monday to Friday)
//         // this.nextActionDateRange = [fromDate, toDate];
//         const fromDateFormatted = fromDate.getFullYear() + "-" + (fromDate.getMonth() + 1).toString().padStart(2, "0") + "-" + fromDate.getDate().toString().padStart(2, "0");
//         const toDateFormatted = toDate.getFullYear() + "-" + (toDate.getMonth() + 1).toString().padStart(2, "0") + "-" + toDate.getDate().toString().padStart(2, "0");
//         return { from: fromDateFormatted, to: toDateFormatted };
//       };
//       const weekdays = getCurrentWeekWeekdays();
//       this.fromdate = weekdays.from;
//       this.todate = weekdays.to;
//       this.weekdatecustomfetch = this.fromdate + ' / ' + this.todate;
//     }
//     setTimeout(() => {
//       // this.initializeWeekplanNextActionDateRangePicker();
//       // this.getAllOverduePlansCounts()
//     }, 0);
//   }, 0)
//   this.router.navigate([],{
//     queryParams:{
//       allvisits:1,
//       stage:type,
//       from:this.fromdate,
//       to:this.todate
//     }
//   });
// }
