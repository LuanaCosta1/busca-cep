import { ChangeDetectionStrategy, Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TypewriterDirective } from '../../cor../../core/utils/typewriter.directive';
import { CepResponse } from '../../core/models/cep-response';
import {
  FormBuilder,
  FormControl,
  FormGroupDirective,
  FormsModule,
  NgForm,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';
import { MatProgressBar } from '@angular/material/progress-bar';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatIcon } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { CepService } from '../../core/services/cep.service';

class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = form?.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}

@Component({
  selector: 'app-cep',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    TypewriterDirective,
    NgxMaskDirective,
    MatProgressBar,
    MatIcon,
    MatTooltipModule,
  ],
  providers: [provideNgxMask()],
  templateUrl: './cep.component.html',
  styleUrl: './cep.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CepComponent implements OnInit {
  protected matcher = new MyErrorStateMatcher();
  protected data = signal<CepResponse | null>(null);
  protected loading = signal(false);
  protected fontIcon = signal('search');
  protected iconChanging = signal(false);
  protected cepTooltipInfo =
    'O CEP (Código de Endereçamento Postal) é um conjunto numérico constituído de oito algarismos, que orienta e acelera o encaminhamento, o tratamento e a distribuição de objetos de correspondência, por meio da sua atribuição a localidades, logradouros, unidades dos Correios, serviços, órgãos públicos, empresas e edifícios.';

  private service = inject(CepService);
  private fb = inject(FormBuilder);
  private snackBar = inject(MatSnackBar);
  protected isDarkTheme = signal(false);

  protected form = this.fb.group({
    cep: [
      '',
      [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(9),
        Validators.pattern('^[0-9-]*$'),
      ],
    ],
  });

  ngOnInit() {
    if (typeof document !== 'undefined') {
      const body = document.body;
      body.classList.add('theme-light');
      body.classList.remove('theme-dark');
      this.isDarkTheme.set(false);
    }
  }

  fetchCep(): void {
    if (this.form.invalid) {
      this.openSnackBar('Por favor, informe um CEP válido.', 'Fechar');
      this.setFontIconWithReset('close');
      return;
    }
    this.loading.set(true);
    const cep = this.form.get('cep')?.value;
    if (!cep) {
      this.openSnackBar('Por favor, informe um CEP válido.', 'Fechar');
      this.loading.set(false);
      this.setFontIconWithReset('close');
      return;
    }
    this.service.getAddressByCep(cep).subscribe({
      next: (data) => {
        this.data.set(data);
        this.setFontIconWithReset('check');
      },
      error: (err) => {
        this.openSnackBar(err?.error?.message || 'Erro ao buscar CEP.', 'Fechar');
        this.loading.set(false);
        this.setFontIconWithReset('close');
      },
      complete: () => this.loading.set(false),
    });
  }

  private setFontIconWithReset(icon: 'search' | 'check' | 'close') {
    this.iconChanging.set(true);
    this.fontIcon.set(icon);
    setTimeout(() => {
      this.iconChanging.set(false);
      this.fontIcon.set('search');
    }, 2000);
  }

  openSnackBar(message: string, action: string): void {
    this.snackBar.open(message, action, { duration: 3000 });
  }

  toggleTheme() {
    if (typeof document !== 'undefined') {
      const body = document.body;
      if (body.classList.contains('theme-dark')) {
        body.classList.remove('theme-dark');
        body.classList.add('theme-light');
        this.isDarkTheme.set(false);
      } else {
        body.classList.remove('theme-light');
        body.classList.add('theme-dark');
        this.isDarkTheme.set(true);
      }
    }
  }
}
