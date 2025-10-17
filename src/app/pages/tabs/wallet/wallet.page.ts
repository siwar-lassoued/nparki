import { Component, OnInit } from '@angular/core';
import { WalletService } from '../../../services/wallet.service'; // Ensure the correct path
import { NavController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-wallet',
  templateUrl: './wallet.page.html',
  styleUrls: ['./wallet.page.scss'],
})
export class WalletPage implements OnInit {
  transactions: any[] = []; // Replace 'any' with your actual Transaction type

  constructor(private walletService: WalletService, private navCtrl: NavController,private route: ActivatedRoute) {} // Inject NavController

  ngOnInit() {
    this.loadTransactions();
  }

  navigateToPaymentMethod() {
    this.navCtrl.navigateForward('/tabs/wallet/paymentmethod');
  }

  loadTransactions() {
    this.walletService.getTransactions().subscribe(transactions => {
      this.transactions = transactions;
    });
  }
}
