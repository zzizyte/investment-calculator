import { Injectable, signal } from '@angular/core';
import { UserInputData } from './investment-input.model';
import { ProcessedData } from './calculated-data.model';

@Injectable({ providedIn: 'root' })
export class InvestmentService {
  resultData = signal<ProcessedData[] | undefined>(undefined);

  calculateInvestmentResults(userInputData: UserInputData) {
    const annualData: ProcessedData[] = [];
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
    this.resultData.set(annualData);
  }
}
