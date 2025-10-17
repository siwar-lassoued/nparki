import { Component, OnInit } from '@angular/core';
import { PaymentMethodService } from '../../../../services/payment-method.service'; // Ensure the correct path
import { WalletService } from '../../../../services/wallet.service'; // Ensure the correct path

@Component({
  selector: 'app-paymentmethod',
  templateUrl: './paymentmethod.page.html',
  styleUrls: ['./paymentmethod.page.scss'],
})
export class PaymentmethodPage {

  amount!: number; // Assuming amount is of type number
  constructor(private walletService: WalletService) {}

  addMoney() {
    if (this.isValidAmount(this.amount)) {
      this.walletService.addMoney( this.amount).subscribe(
        response => {
          console.log('Money added successfully', response);
        },
        error => {
          console.error('Error adding money', error);
        }
      );
    } else {
      console.error('Invalid payment method or amount');
    }
  }

  private isValidAmount(amount: number): boolean {
    return amount > 0; // Check if the amount is greater than 0
  }


}
