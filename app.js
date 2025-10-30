var app = angular.module('expenseApp', []);

app.controller('ExpenseController', function($scope) {
  $scope.expenses = JSON.parse(localStorage.getItem('expenses')) || [];
  $scope.expense = {};
  $scope.editMode = false;

  // Add or update expense
  $scope.addOrUpdateExpense = function() {
    if ($scope.editMode) {
      $scope.expenses[$scope.editIndex] = $scope.expense;
      $scope.editMode = false;
    } else {
      $scope.expenses.push($scope.expense);
    }
    $scope.saveExpenses();
    $scope.expense = {};
  };

  // Edit expense
  $scope.editExpense = function(exp) {
    $scope.editMode = true;
    $scope.editIndex = $scope.expenses.indexOf(exp);
    $scope.expense = angular.copy(exp);
  };

  // Delete expense
  $scope.deleteExpense = function(exp) {
    var index = $scope.expenses.indexOf(exp);
    $scope.expenses.splice(index, 1);
    $scope.saveExpenses();
  };

  // Save to localStorage
  $scope.saveExpenses = function() {
    localStorage.setItem('expenses', JSON.stringify($scope.expenses));
  };
});
