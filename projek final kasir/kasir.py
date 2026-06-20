#projek kasir
#fungsi untuk login sebagai admin


def produk_search (data,target):
    found_product =[]
    total_stok = 0


    #menggunakan algoritma linear search
    for row in data:
        #statement untuk melihat stok 
        if target.upper() == row["kategori"].upper():
            found_product.append(row)
            total_stok += row["stok"]
    return found_product,total_stok

def bayar (Data,Target,jumlah):
    nama = ""
    sub_total = 0

    #menjumlahkan produk dan harga
    for row in Data:
        #statement menjumlahkan harga
      if Target == row["kode"]:
          if row["stok"] >= jumlah:
           row["stok"] -=  jumlah  
           sub_total = row["harga"]*jumlah
           nama = row["produk"]
           return nama,sub_total
          else:
            print("stok tidak cukup")    
    return None, 0

def login_account(akun):
   AKUN = input("MASUKKAN USERNAME:")
   PASS = input("MASUKKAN SANDI :")
   print("="*44)
   for user in akun:
      if AKUN.upper() == user["akun"]:
         if PASS == user["password"]:
            print(f"SELAMAT DATANG {user["akun"]}❤❤❤")
            return True
         else:
            print("SANDI YANG ANDA MASUKKAN SALAH❎")
            return False
   print("USERNAME TIDAK DITEMUKAN❎")
   return False

#main program
produk = [{"produk" :"LE MINERALE", "kategori":"MINUMAN","harga":3000,"stok":20,"kode":10},
          {"produk" :"INDOMIE GORENG","kategori":"MAKANAN","harga":3500,"stok":10,"kode":11},
          {"produk" :"PUCUK HARUM","kategori":"MINUMAN","harga":3500,"stok":15,"kode":12},
          {"produk" :"MASAKO","kategori":"BUMBU","harga":500,"stok":25,"kode":13}]

akun = [{"akun":"ADMIN123","password":"admin123"}]
while  True:
 print("="*5,"SELAMAT DATANG di TOKO HAYATI","="*8)
 print("="*5,"jl.Karya Bakti Medono,Pekalongan","="*5)
 print("Anda mau login sebagai apa?")
 print("1.ADMIN")
 print("2.KASIR")
 print("3.keluar")
 print("="*44)
 pilihan = int(input("masukkan pilihan anda (1-3):"))
 print("="*44)
 if pilihan == 1:
  print("MASUKKAN AKUN GMAIL ANDA SERTA PASSWORDNYA!!!")

  if login_account(akun):  
             while True:
               print("="*44)
               print("MENU ADMIN")
               print("1.cek stok barang")
               print("2.update stok barang")
               print("3.menambah produk")
               print("4.menghapus produk")
               print("5.registrasi akun")
               print("6.KELUAR")
               print("="*44)
               sub_pilihan = int(input("masukkan pilihan ADMIN😎:"))
               if sub_pilihan == 1:
                   print("="*44)
                   print("|"," "*11,"STOK BARANG"," "*16,"|")
                   print("="*44)
                   kategori = input("masukkan kategori produk:")
                   L_P,T = produk_search(produk,kategori)
                   if L_P:
                       print(f"DITEMUKAN {len(L_P)} PRODUK")
                       for b in L_P:
                        print(f"|produk : {b["produk"]}| stok : {b["stok"]}|kode : {b["kode"]}|")
                       print("|",f"Total stok kategori {kategori}:{T}"," "*10,"|")
                       print("="*44)
                   else:
                      print(f"kategori {kategori} tidak ditemukan")
                      print('='*44)
               elif sub_pilihan == 2:
                 print("="*44)
                 print("|"," "*11,"UPDATE STOK"," "*16,"|")
                 print("="*44)
                 chose = input("APAKAH INGIN MENAMBAH ATAU MENGURANGI?(+/-):")
                 print("="*44)
                 if chose == "+": 
                   p_S = int(input("masukkan kode produk yang ingin diupdate stok:"))
                   for p in produk:
                    if p["kode"] == p_S:
                       try:
                          tambah = int(input("MASUKKAN BERAPA STOK YANG INGIN DITAMBAH:"))
                          p["stok"] += tambah
                          print(f"total produk:{p["produk"]}|kode:{p['kode']} diperbarui✅")
                       except ValueError:
                          print("input harus berupa angka !!!!")
                    break
                   else:
                     print("KODE PRODUK TIDAK DITEMUKAN!!!")
                 else :
                   p_S = int(input("masukkan kode produk yang ingin diupdate stok:"))
                   for p in produk:
                     if p["kode"] == p_S:
                       try:
                          kurang = int(input("MASUKKAN BERAPA STOK YANG INGIN DIKURANGI:"))
                          if p ["stok"] >= kurang:
                           p["stok"] -= kurang
                           print(f"total produk:{p["produk"]}|kode:{p['kode']} diperbarui✅")
                          else:
                             print(f"GAGAL UPDATE STOK❎,SISA STOK PRODUK: {p["produk"]}: {p['stok']} ")
                       except ValueError:
                          print("input harus berupa angka !!!!")
                       break
                   else:
                      print("KODE PRODUK TIDAK DITEMUKAN!!!")
                            
               elif sub_pilihan == 3:
                  print("="*44)
                  print("|"," "*11,"PRODUK BARU"," "*16,"|")
                  print("="*44)
                  P = input("MASUKKAN NAMA PRODUK:")
                  K = input("MASUKKAN KATEGORI   :")
                  try:
                   H = int(input("MASUKKAN HARGA :"))
                   S = int(input("MASUKKAN STOK  :"))
                   C = int(input("MASUKKAN KODE  :"))
                  except ValueError:
                     print("MASUKKAN HARGA BERUPA ANGKA!!!")
                     continue
                  print("="*44)   
                  produk_baru = {"produk":P.upper(),"kategori":K.upper(),"harga":H,"stok":S,"kode":C}
                  produk.append(produk_baru)
                  print("PRODUK BERHASIL DITAMBAHKAN")
                  print("="*44)
               elif sub_pilihan == 4:
                 print("="*44)
                 print("|"," "*11,"HAPUS PRODUK"," "*16,"|")
                 print("="*44)
                 try:
                  S_C = int(input("MASUKKAN KODE PRODUK YANG INGIN DIHAPUS:"))
                 except ValueError:
                    print("MASUKKAN KODE DENGAN BENAR !!!")
                    continue
                 for i in range (len(produk)):
                    if produk[i]["kode"] == S_C:
                     print(f"PRODUK :{produk[i]["produk"]}")
                     pil = input("apakah anda yakin? y/n:")
                     if pil == "y":
                        produk.pop(i)
                        print("PRODUK BERHASIL DIHAPUS✅")
                     else:
                        print("PRODUK TIDAK JADI DIHAPUS.")
                     break

                 else:
                     print("KODE PRODUK TIDAK DITEMUKAN❎")
               elif sub_pilihan == 5:
                  print("="*44)
                  print("|"," "*11,"REGISTRASI AKUN"," "*16,"|")
                  print("="*44)
                  username = input("MASUKKAN USERNAME BARU:")
                  while True:
                   Pass     = input("MASUKKAN SANDI BARU  :")
                   confirm  = input("KONFIRMASI SANDI BARU:")
                   if confirm == Pass:
                        break
                   else:
                        print("PERIKSA KEMBALI KONFIRMASI ANDA!!")
                  akun_baru = {"akun":username.upper(),"password":Pass.lower()}
                  akun.append(akun_baru)
                  print("AKUN BARU BERHASIL DITAMBAHKAN")
                  print("="*44)
               elif sub_pilihan == 6:
                     print(f"SAMPAI JUMPA 🖐")  
                     print("="*44)
                     break 
               else:
                 print("PILIHAN TIDAK VALID")
                 print("MOHON MASUKKAN DENGAN BENAR!!!")         

  else:
       print("AKUN TIDAK VALID!!!")
 elif pilihan == 2 :
   while True:
    print("="*44)
    print("MENU KASIR")
    print("1.cek stok barang")
    print("2.transaksi")
    print("3.KELUAR")
    print("="*44)
    second_choice = int(input("MASUKKAN PILIHAN ANDA(1-3):"))
    if second_choice == 1:
                   print("="*44)
                   print("|"," "*11,"STOK BARANG"," "*16,"|")
                   print("="*44)
                   kategori = input("masukkan kategori produk:")
                   L_P,T = produk_search(produk,kategori)
                   if L_P:
                       print(f"DITEMUKAN {len(L_P)} PRODUK")
                       for b in L_P:
                        print(f"|produk : {b["produk"]}| stok : {b["stok"]}|kode : {b["kode"]}|harga:{b["harga"]}")
                       print("|",f"Total stok kategori {kategori}:{T}"," "*10,"|")
                       print("="*44)
                   else:
                      print(f"kategori {kategori} tidak ditemukan")
                      print('='*44)
    elif second_choice == 2:
           print("="*44)
           print("|"," "*11,"TRASNSAKSI"," "*16,"|")
           print("="*44)  
           TOTAL = 0
           D_B =[]
    while True:    
       try:
          code = int(input("MASUKKAN KODE PRODUK(0 untuk keluar):"))           
          if code == 0:
             break  
          jmlh = int(input("MASUKKAN JUMLAH INGIN DIBELI:"))
          keranjang, T_P = bayar(produk,code,jmlh)
          if keranjang:
            D_B.append({"nama":keranjang,"jmlh":jmlh,"sub":T_P})
            TOTAL += T_P
            print(f"{keranjang}:telah masuk✅")
          else:
               print("KODE BARANG TIDAK ADA ATAU STOK ABIS❎")
       except ValueError:
              print("MASUKKAN KODE BERUPA ANGKA!!!")
    if D_B:
     print("="*44)
     print("|"," "*11,"SUBTOTAL"," "*30,"|")
     for t in D_B:
      print(f"|produk:{t["nama"]:<15}|jumlah:{t["jmlh"]:<3}|harga:Rp.{t["sub"]:<10}| ")
    print("="*44)   
    print(f"TOTAL :RP.{TOTAL:>30}")
    print("="*44)
    while True:
       try: 
          uang = int(input("MASUKKAN UANG PEMBAYARAN:"))
          if uang < TOTAL:
           print("MOHON MAAF UANG ANDA TIDAK CUKUP!!")
          else:   
           kembalian = uang - TOTAL
           print("\n")
           print("="*40)
           print(f"{'TOKO HAYATI':^40}")
           print(f"{'Jl. Karya Bakti Medono, Pekalongan':^40}")
           print("="*40)
           print("-" * 40)
           print(f" TOTAL BELANJA : Rp.{TOTAL:>18}")
           print(f" TUNAI         : Rp.{uang:>18}")
           print(f" KEMBALIAN     : Rp.{kembalian:>18}")
           print("-" * 40)
           print(f"{'TERIMA KASIH TELAH BERBELANJA':^40}")
           print(f"{'Kritik & Saran: 0812-1234-5678':^40}")
           print("="*40)
           print("\n")
          break
       except ValueError:
        print("MASUKKAN UANG DENGAN BENAR!!!")
        
 else:
    print("SAMPAI JUMPA LAGI🙌🙌")
    print("="*44)
    break

              

          




     
    
          




            

