import { Component } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { UserInputComponent } from './user-input/user-input.component';
import type { UserInputData } from './investment-input.model';
import type { ProcessedData } from './calculated-data.model';
import { InvestmentResultsComponent } from './investment-results/investment-results.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, UserInputComponent, InvestmentResultsComponent],
  templateUrl: './app.html',
})
export class AppComponent {
  calculatedAnnualData?: ProcessedData[];
  calculateInvestmentResults(userInputData: UserInputData) {
    const annualData = [];
    let investmentValue = userInputData.initialInvestment;

    for (let i = 0; i < userInputData.duration; i++) {
      const year = i + 1;
      const interestEarnedInYear =
        investmentValue * (userInputData.expectedReturn / 100);
      investmentValue += interestEarnedInYear + userInputData.annualInvestment;
      const totalInterest =
        investmentValue -
        userInputData.annualInvestment * year -
        userInputData.initialInvestment;
      annualData.push({
        year: year,
        interest: interestEarnedInYear,
        valueEndOfYear: investmentValue,
        annualInvestment: userInputData.annualInvestment,
        totalInterest: totalInterest,
        totalAmountInvested:
          userInputData.initialInvestment +
          userInputData.annualInvestment * year,
      });
    }
    this.calculatedAnnualData = annualData;
  }
}
