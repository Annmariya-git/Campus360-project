var app =angular.module('campus360',[]);

app.controller("dashboardcontroller",function($scope){


  $scope.collegename="FiSaT";
  $scope.totalStudents = 1200;
  $scope.totalFaculty = 120;
  console.log("dashboard controller is loaded");

  $scope.students=[

    "Ann","Rahul","Jhon","Ferran"
  ];

    $scope.fees = 25600;

    $scope.today = new Date();

    $scope.addstudent=function(){

    $scope.totalStudents++;
  };
});

