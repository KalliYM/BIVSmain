import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface BatchRecord {
  batchName: string;
  status: string;
  priority: string;
  clientName: string;
  inputFileName: string;
  idCount: number;
  dateSubmitted: string;
  timeSubmitted: string;
}

@Component({
  selector: 'app-batch-identity',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './batch-identity.component.html',
  styleUrls: ['./batch-identity.component.css']
})
export class BatchIdentityComponent {
  records: BatchRecord[] = [
    {
      batchName: 'Verification Batch 001',
      status: 'Processed',
      priority: 'Normal',
      clientName: 'Easy Debit',
      inputFileName: 'susan_mashigo.txt',
      idCount: 51,
      dateSubmitted: 'Jan 4, 2024',
      timeSubmitted: '09:02:19'
    },
    {
      batchName: 'ID Check Batch 0101',
      status: 'Processed',
      priority: 'Normal',
      clientName: 'Easy Debit',
      inputFileName: 'mike_tshabalala.txt',
      idCount: 2,
      dateSubmitted: 'Jan 4, 2024',
      timeSubmitted: '09:01:19'
    },
    {
      batchName: 'Customer Data Batch 2025',
      status: 'Processed',
      priority: 'Normal',
      clientName: 'Easy Debit',
      inputFileName: 'todd_stevens.txt',
      idCount: 8,
      dateSubmitted: 'Jan 4, 2024',
      timeSubmitted: '08:02:19'
    },
    {
      batchName: 'User Batch Jan 2025',
      status: 'Processed',
      priority: 'Normal',
      clientName: 'Easy Debit',
      inputFileName: 'koketso_mokgoko.txt',
      idCount: 10,
      dateSubmitted: 'Jan 4, 2024',
      timeSubmitted: '08:01:19'
    },
    {
      batchName: 'ID Check Batch 0100',
      status: 'Processed',
      priority: 'Normal',
      clientName: 'Easy Debit',
      inputFileName: 'devon_johnson.txt',
      idCount: 10,
      dateSubmitted: 'Jan 4, 2024',
      timeSubmitted: '07:02:19'
    },
    {
      batchName: 'ID Check Batch 0099',
      status: 'Processed',
      priority: 'Normal',
      clientName: 'Easy Debit',
      inputFileName: 'sipho_mthembu.txt',
      idCount: 4,
      dateSubmitted: 'Jan 4, 2024',
      timeSubmitted: '07:00:19'
    },
    {
      batchName: 'ID Check Batch 0098',
      status: 'Processed',
      priority: 'Normal',
      clientName: 'Easy Debit',
      inputFileName: 'steven_adelman.txt',
      idCount: 7,
      dateSubmitted: 'Jan 4, 2024',
      timeSubmitted: '06:32:19'
    }
  ];
}
