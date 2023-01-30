Feature: SystemTest feature

    @demo @smoke @debug
    Scenario Outline: <TestID>Run Web System feature
      Given A web page Regiter open 
      When Enter 
      When Submit 
      When Scroll down
      Then Navigate to the pages
      Examples:
           | TestID      | 
           | Demo_TC005  | 