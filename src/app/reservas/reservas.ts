import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-reservas',
  standalone: false,
  templateUrl: './reservas.html',
  styleUrl: './reservas.css',
})
export class Reservas implements OnInit {
  reservasForm!: FormGroup;
  destino = ['Paris', 'Nova York', 'Tokio', 'Rio de Janeiro'];

  constructor(private fb: FormBuilder){}

  ngOnInit(){
      const dadosSalvos = JSON.parse(localStorage.getItem('reservas') || '{}');
      this.reservasForm = this.fb.group({
        destino: [dadosSalvos.destino || '', Validators.required],
        dataIda: [dadosSalvos.dataIda || '', Validators.required],
        dataVolta: [dadosSalvos.dataVolta || '', Validators.required],
        passageiros: [
          dadosSalvos.passageiros || '', 
          [Validators.required, Validators.min(1), Validators.max(5)]
        ],
        email: [
          dadosSalvos.email || '',
          [Validators.required, Validators.email]
        ]
      });
  }

  onSubmit(){
    if (this.reservasForm.valid){
      console.log(this.reservasForm.value);
      localStorage.removeItem('reservas');
      this.reservasForm.reset();
    }
  }

}
