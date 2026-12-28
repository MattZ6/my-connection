export const pt = {
  translation: {
    app: {
      development: {
        name: "Minha Conexão (Dev Client)",
      },
      preview: {
        name: "Minha Conexão (Preview)",
      },
      production: {
        name: "Minha Conexão",
      },
    },

    quick_actions: {
      details: "Detalhes",
      network_updates: "Atualizações",
      whats_new: "Novidades",
      feedback: {
        title: "Feedback",
        subject: "Feedback do Minha Conexão",
      },
    },
    tabs: {
      home: { title: "Início" },
      settings: { title: "Configurações" },
    },

    home: {
      toolbar: {
        settings: "Configurações",
        settings_with_news: "Configurações, há novidades",
      },
      simulation: {
        active: "Simulando: {{scenario}}",
        previous: "Estado de rede anterior",
        next: "Próximo estado de rede",
      },
      header: {
        type: {
          wifi: "Wi-Fi",
          cellular: "Rede móvel",
          ethernet: "Ethernet",
          vpn: "VPN",
          bluetooth: "Bluetooth",
          other: "Outra",
          wimax: "WiMAX",
          unknown: "Conexão desconhecida",
          none: "Sem conexão",
        },
        subtitle: {
          connected: "Conectado",
          not_connected: "Não conectado",
          show_network_name: "Mostrar nome da rede",
        },
      },
      quality: {
        no_signal: "Sem sinal",
        weak: "Fraco",
        fair: "Regular",
        good: "Bom",
        excellent: "Excelente",
      },
      gauge: {
        a11y: "Intensidade do sinal {{ value }}%, {{ quality }}",
        mobile: "Rede móvel",
        wired: "Cabeada",
        vpn: "VPN ativa",
        tethering: "Compartilhada",
        other: "Outra rede",
        unknown: "Desconhecida",
        offline: "Offline",
        not_connected: "Não conectado",
        checking: "Verificando",
      },
      status: {
        reachable: "Internet acessível",
        unreachable: "Sem acesso à internet",
        offline: "Sem internet",
        checking: "Verificando internet…",
      },
      link_speed: {
        title: "Velocidade do Wi-Fi",
        unit: "Mbps",
        download: "Download",
        upload: "Upload",
      },
      pills: {
        metered: "Conexão limitada · usa seu plano de dados",
        vpn: "Os detalhes do sinal ficam ocultos pela VPN",
      },
      details: {
        button: "Ver detalhes",
        title: "Detalhes da conexão",
        copied: "Copiado",
        sections: {
          network: "Rede",
          wifi: "Wi-Fi",
          signal: "Sinal",
          ip: "Configuração de IP",
          mobile: "Rede móvel",
          properties: "Propriedades",
        },
        fields: {
          ssid: "Nome (SSID)",
          bssid: "BSSID",
          band: "Banda",
          channel: "Canal",
          standard: "Padrão",
          security: "Segurança",
          strength: "Intensidade",
          rssi: "Sinal",
          link_speed: "Velocidade do Wi-Fi",
          ip_address: "Endereço IP",
          subnet: "Máscara de sub-rede",
          carrier: "Operadora",
          generation: "Geração",
          connection_type: "Tipo de conexão",
          metered: "Conexão limitada",
          internet: "Acesso à internet",
          wifi_enabled: "Wi-Fi ligado",
        },
        values: {
          yes: "Sim",
          no: "Não",
          unknown: "—",
          hidden: "Oculto",
          band: { "2_4": "2,4 GHz", "5": "5 GHz", "6": "6 GHz" },
          strength: "{{ value }}%",
          rssi: "{{ value }} dBm",
          security: {
            open: "Aberta",
            owe: "Enhanced Open (OWE)",
            wep: "WEP",
            wpa_wpa2: "WPA/WPA2",
            wpa3: "WPA3",
            wpa_wpa2_enterprise: "WPA/WPA2-Enterprise",
            wpa3_enterprise: "WPA3-Enterprise",
            passpoint: "Passpoint",
            wapi: "WAPI",
            dpp: "Wi-Fi Easy Connect",
            other: "Outra",
          },
          link_speed: "{{ download }} / {{ upload }} Mbps",
        },
        info: {
          current: "Sua rede",
          ideal: "O ideal",
          rssi: {
            title: "Sinal em dBm",
            intro:
              "O dBm mede a força com que o sinal do roteador chega ao seu celular.\n\nÉ sempre negativo e, quanto mais perto de zero, mais forte. Cada 10 dBm mais perto de zero é um sinal 10 vezes mais forte.",
            ideal:
              "-67 dBm ou mais, para chamadas de vídeo e streaming sem engasgos. Se o seu estiver abaixo disso, tente chegar mais perto do roteador ou se afastar de paredes, espelhos e eletrodomésticos.",
            items: {
              excellent: {
                label: "-55 dBm ou mais",
                description:
                  "Excelente. Geralmente quer dizer que você está perto do roteador.",
              },
              good: {
                label: "-56 a -67 dBm",
                description:
                  "Bom. Dá conta de chamadas de vídeo, streaming e jogos.",
              },
              fair: {
                label: "-68 a -75 dBm",
                description:
                  "Regular. Tranquilo para navegar e trocar mensagens, mas chamadas podem travar.",
              },
              weak: {
                label: "Abaixo de -75 dBm",
                description:
                  "Fraco. As páginas demoram a carregar e a conexão pode cair.",
              },
            },
          },
          standard: {
            title: "Padrão Wi-Fi",
            intro:
              "A geração do Wi-Fi que o celular e o roteador usam para conversar. Cada nova geração é mais rápida e aguenta mais aparelhos ao mesmo tempo.\n\nA conexão usa o padrão mais novo que os dois suportam.",
            ideal:
              "Wi-Fi 6 ou mais novo. O Wi-Fi 5 ainda atende bem a maioria das pessoas. Um padrão mais novo só ajuda quando o roteador e o celular suportam.",
            items: {
              wifi_7: {
                label: "Wi-Fi 7 (802.11be)",
                description:
                  "O mais novo. Usa várias bandas ao mesmo tempo, com mais velocidade e menos latência.",
              },
              wifi_6e: {
                label: "Wi-Fi 6E (802.11ax)",
                description:
                  "O Wi-Fi 6 na banda de 6 GHz, mais rápida e menos congestionada, mas com alcance menor.",
              },
              wifi_6: {
                label: "Wi-Fi 6 (802.11ax)",
                description:
                  "Lida bem com muitos aparelhos conectados e economiza a bateria do celular.",
              },
              wifi_5: {
                label: "Wi-Fi 5 (802.11ac)",
                description:
                  "Ainda dá conta de streaming e chamadas de vídeo na maioria das casas.",
              },
              wifi_4: {
                label: "Wi-Fi 4 (802.11n)",
                description:
                  "Mais antigo e mais lento, comum na banda de 2,4 GHz. Serve para navegar.",
              },
              legacy: {
                label: "802.11a/b/g",
                description: "Muito antigo e lento, de antes de 2009.",
              },
              wigig: {
                label: "WiGig (802.11ad)",
                description:
                  "Usa a banda de 60 GHz. Muito rápido, mas só no mesmo cômodo.",
              },
            },
          },
          band: {
            title: "Banda e canal",
            intro:
              "O Wi-Fi viaja em bandas de rádio. As mais baixas vão mais longe e atravessam melhor as paredes. As mais altas são mais rápidas, mas alcançam menos.\n\nCada banda é dividida em canais. Redes vizinhas no mesmo canal dividem o ar e deixam umas às outras mais lentas. Normalmente o roteador escolhe o canal sozinho.",
            ideal:
              "5 GHz ou 6 GHz perto do roteador, 2,4 GHz nos cômodos mais longe. Muitos roteadores usam um nome só para todas as bandas e trocam por você.",
            items: {
              "2_4": {
                label: "2,4 GHz",
                description:
                  "Vai mais longe e atravessa melhor as paredes, mas é mais lenta e congestionada. Vizinhos, Bluetooth e até micro-ondas usam essa banda.",
              },
              "5": {
                label: "5 GHz",
                description:
                  "Bem mais rápida e menos congestionada. Alcança menos e perde força nas paredes.",
              },
              "6": {
                label: "6 GHz",
                description:
                  "A mais nova, do Wi-Fi 6E e 7. Muito rápida e quase vazia, mas com o menor alcance.",
              },
            },
          },
          link_speed: {
            title: "Velocidade do Wi-Fi",
            intro:
              "A velocidade com que o celular e o roteador conversam pelo ar. Não é a velocidade da sua internet.\n\nO plano de internet é um limite depois do roteador, por isso um teste de velocidade costuma mostrar menos. Esse número muda o tempo todo com a distância, as paredes e as interferências.",
            ideal:
              "Acima da velocidade do seu plano de internet, para o Wi-Fi não ser o gargalo. Se estiver abaixo, chegue mais perto do roteador ou use a banda de 5 GHz.",
            items: {
              download: {
                label: "Download",
                description:
                  "Do roteador para o celular: abrir páginas, assistir vídeos e baixar arquivos.",
              },
              upload: {
                label: "Upload",
                description:
                  "Do celular para o roteador: enviar fotos, backups e o seu vídeo nas chamadas.",
              },
            },
          },
          metered: {
            title: "Conexão limitada",
            intro:
              "O Android marca uma rede como limitada quando ela pode usar um plano de dados, como os dados móveis ou o roteador de outro celular. Não é defeito.\n\nEm redes limitadas, o Android e muitos apps economizam dados: atualizações grandes e backups esperam, e os vídeos podem tocar em qualidade menor.",
            ideal:
              "Não, no Wi-Fi de casa. Se lá aparecer Sim, abra a rede nas configurações de Wi-Fi do Android e marque como ilimitada.",
            items: {
              no: {
                label: "Não",
                description:
                  "Sem limite de dados. Atualizações e backups rodam normalmente.",
              },
              yes: {
                label: "Sim",
                description:
                  "Pode usar dados de um plano. Downloads grandes esperam uma rede ilimitada.",
              },
            },
          },
          security: {
            title: "Segurança",
            intro:
              "Como a rede protege os dados entre o celular e o roteador, para que ninguém por perto consiga ler.",
            ideal:
              "WPA3, ou WPA2 com uma senha longa quando o roteador ou algum aparelho não suporta WPA3. Dá para mudar isso nas configurações do roteador.",
            risk: {
              open: "Esta rede não tem criptografia. A maioria dos apps e sites protege os próprios dados, mas evite digitar senhas ou dados do banco aqui, ou use uma VPN.",
              wep: "O WEP já não protege a rede. Se o roteador for seu, mude para WPA2 ou WPA3 nas configurações dele.",
            },
            items: {
              wpa3: {
                label: "WPA3",
                description:
                  "O mais recente e o mais difícil de quebrar, mesmo com uma senha simples.",
              },
              wpa_wpa2: {
                label: "WPA/WPA2",
                description:
                  "Comum e seguro com uma senha longa. O Android mostra WPA e WPA2 juntos.",
              },
              enterprise: {
                label: "Enterprise",
                description:
                  "Usado em empresas e universidades. Cada pessoa entra com a própria conta.",
              },
              owe: {
                label: "Enhanced Open (OWE)",
                description:
                  "Sem senha, mas com a conexão criptografada. Aparece em cafés e aeroportos.",
              },
              wep: {
                label: "WEP",
                description: "Ultrapassado. Pode ser quebrado em minutos.",
              },
              open: {
                label: "Aberta",
                description:
                  "Sem senha e sem criptografia. Quem estiver por perto pode ver o que apps e sites não protegem por conta própria.",
              },
              passpoint: {
                label: "Passpoint",
                description:
                  "Entra sozinho em redes parceiras, com a mesma proteção do Enterprise.",
              },
              dpp: {
                label: "Wi-Fi Easy Connect",
                description:
                  "Os aparelhos entram com um QR code, com a mesma proteção do WPA3.",
              },
              wapi: {
                label: "WAPI",
                description: "Um padrão chinês, usado principalmente na China.",
              },
              other: {
                label: "Outra",
                description: "Um tipo que o Android não detalha.",
              },
            },
          },
        },
        notes: {
          hidden_network:
            "O Android só compartilha o nome do Wi-Fi e o BSSID com apps que têm acesso à localização. Sua localização nunca é armazenada nem compartilhada.",
          allow_access: "Permitir acesso",
          cellular:
            "Endereço IP e intensidade do sinal não ficam disponíveis para dados móveis.",
          vpn: "A VPN esconde a rede por baixo dela, então só essas propriedades ficam disponíveis.",
          bluetooth:
            "Internet compartilhada de outro aparelho via Bluetooth. Não há outros detalhes disponíveis para essa conexão.",
          other:
            "Não há outros detalhes disponíveis para esse tipo de conexão.",
        },
      },
      network_name: {
        dismiss: "Agora não",
        footnote: "Sua localização nunca é armazenada nem compartilhada.",
        handling: {
          permission_request: {
            title: "Acessar nome da rede Wi-Fi",
            message:
              "Para exibir o nome da rede Wi-Fi (SSID), este app precisa de acesso à localização. Isso é uma exigência do Android.",
            action: { title: "Permitir Acesso" },
          },
          permission_blocked: {
            title: "Permissão necessária",
            message:
              "A permissão de localização foi negada.\nVocê pode ativá-la nas configurações do dispositivo.",
            action: { title: "Abrir Configurações" },
          },
          precision_required: {
            title: "Localização precisa necessária",
            message:
              "Para exibir informações detalhadas da rede Wi-Fi, é necessário ativar a localização precisa.\nAjuste nas configurações do dispositivo.",
            action: { title: "Abrir Configurações" },
          },
          location_off: {
            title: "Ativar localização",
            message:
              "É necessário ativar a localização para acessar os dados da rede Wi-Fi.",
            action: { title: "Abrir Configurações" },
          },
        },
      },
      hints: {
        dismiss: "Dispensar",
        actions: {
          open_network_settings: "Abrir configurações de rede",
          choose_network: "Escolher uma rede",
          turn_on_wifi: "Ligar o Wi-Fi",
          learn_more: "Saiba mais",
        },
        offline: {
          title: "Você está offline",
          message: "Ligue o Wi-Fi ou os dados móveis para se conectar.",
        },
        wifi_disconnected: {
          title: "Sem rede conectada",
          message:
            "O Wi-Fi está ligado, mas você não está conectado a nenhuma rede.",
        },
        wifi_no_internet: {
          title: "Conectado, mas sem internet",
          message:
            "A rede pode exigir login, ou o roteador está sem internet agora.",
        },
        cellular_no_internet: {
          title: "Conectado, mas sem internet",
          message:
            "Confira se seu plano de dados está ativo ou se há cobertura aqui.",
        },
        weak_signal: {
          title: "Sinal fraco",
          message:
            "Chegue mais perto do roteador ou tire obstáculos entre vocês.",
        },
        slow_cellular: {
          title: "Rede móvel lenta",
          message:
            "Você está no {{ generation }}. Páginas e vídeos podem carregar devagar aqui.",
        },
        slow_link: {
          title: "Velocidade do Wi-Fi baixa",
          message:
            "O celular e o roteador estão conversando em baixa velocidade. Chegar mais perto ou reiniciar o Wi-Fi pode ajudar.",
        },
        open_network: {
          title: "Rede aberta",
          message:
            "Este Wi-Fi não tem senha nem criptografia. Evite digitar senhas ou dados do banco aqui.",
        },
        wep_network: {
          title: "Segurança ultrapassada",
          message:
            "Este Wi-Fi usa WEP, que já não protege a rede. Se o roteador for seu, mude para WPA2 ou WPA3.",
        },
        fair_signal: {
          title: "O sinal poderia ser melhor",
          message:
            "Chamadas de vídeo podem travar. Chegar um pouco mais perto do roteador pode ajudar.",
        },
        band_2_4: {
          title: "Você está na banda de 2,4 GHz",
          message:
            "Se o seu roteador também tem uma rede de 5 GHz, ela costuma ser mais rápida quando você está perto.",
        },
        metered_wifi: {
          title: "Este Wi-Fi é limitado",
          message:
            "O Android trata ele como dados móveis, então alguns apps podem limitar o uso em segundo plano.",
        },
        mobile_data: {
          title: "Usando dados móveis",
          message:
            "O Wi-Fi está desligado. Ligar ele pode economizar seu plano de dados.",
        },
        vpn: {
          title: "VPN ativa",
          message:
            "Velocidade e sinal dependem do servidor da VPN, então os números aqui podem variar.",
        },
      },
    },

    settings: {
      meta: { title: "Configurações" },
      sections: {
        environment_banner: {
          development: {
            title: "Versão de desenvolvimento",
            description:
              "Esta versão é usada para desenvolvimento e testes. Algumas funcionalidades podem estar incompletas ou instáveis.",
          },
          preview: {
            title: "Versão de prévia",
            description:
              "Esta é uma versão de prévia do app. Algumas funcionalidades ainda estão em evolução.",
          },
        },
        testing: {
          title: "Testes",
          links: {
            network_simulation: {
              title: "Simular rede",
              off: "Desligada",
            },
          },
        },
        network: {
          title: "Rede",
          links: {
            network_updates: {
              title: "Atualizações de rede",
              value: {
                enabled: "A cada {{frequency}}",
                disabled: "Desativadas",
              },
            },
            location: {
              title: "Acesso à localização",
              value: {
                allowed: "Permitido",
                approximate: "Aproximado",
                not_allowed: "Não permitido",
              },
            },
          },
        },
        general: {
          title: "Geral",
          links: {
            appearance: {
              title: "Aparência",
              value: { system: "Sistema", light: "Claro", dark: "Escuro" },
            },
            language: { title: "Idioma" },
            haptics: { title: "Feedback tátil" },
          },
        },
        privacy: {
          title: "Privacidade",
          links: {
            crash_reports: {
              title: "Relatórios de erro",
              value: { on: "Ativado", off: "Desativado" },
            },
            privacy_policy: { title: "Política de Privacidade" },
          },
        },
        about: {
          title: "Sobre",
          links: {
            about: { title: "Sobre" },
            changelog: { title: "Changelog", badge: "Novo" },
            licenses: { title: "Licenças" },
          },
        },
      },
      disclaimer: {
        title: "A sua rede continua sua",
        text: "O app lê a sua conexão no seu celular, e é lá que ela fica.",
      },
    },

    privacy: {
      meta: { title: "Relatórios de erro" },
      sections: {
        crash_reports: {
          title: "Diagnóstico",
          fields: {
            crash_reports: {
              title: "Enviar relatórios de erro",
              description:
                "Detalhes anônimos de erros que ajudam a corrigir bugs. Desativado por padrão.",
            },
          },
        },
        never_sent: {
          title: "Nunca enviado",
          items: {
            network_name: "Nome da rede (SSID)",
            bssid: "BSSID",
            ip_address: "Endereço IP",
            location: "Localização",
          },
        },
      },
    },

    preferences: {
      meta: { title: "Atualizações de rede" },
      sections: {
        automatic_updates: {
          title: "Atualizações automáticas",
          fields: {
            automatic_updates: {
              title: "Atualizações automáticas",
              description: "Atualiza automaticamente as informações da rede.",
            },
            frequency: { title: "Frequência de atualização" },
          },
        },
        status: {
          title: "Status",
          fields: {
            last_updated: {
              title: "Última atualização",
              value: {
                now: "agora",
                seconds_one: "há {{count}} segundo",
                seconds_other: "há {{count}} segundos",
                minutes_one: "há {{count}} minuto",
                minutes_other: "há {{count}} minutos",
                hours_one: "há {{count}} hora",
                hours_other: "há {{count}} horas",
                days_one: "há {{count}} dia",
                days_other: "há {{count}} dias",
              },
            },
          },
          actions: {
            refresh: { title: "Atualizar status da rede" },
          },
        },
      },
      frequency_sheet: {
        title: "Frequência de atualização",
        description:
          "Com que frequência o app atualiza as informações da sua rede enquanto está aberto.",
        default: "Padrão",
        options: {
          "5s": "Quase em tempo real. Útil para achar o melhor lugar para o sinal.",
          "15s":
            "Mostra mudanças mais rápido. Bom quando você está se movendo.",
          "30s": "Um equilíbrio entre dados atualizados e menos atualizações.",
          "60s": "Menos atualizações. Bom quando você fica num lugar só.",
        },
      },
    },

    permissions: {
      meta: { title: "Acesso à localização" },
      intro:
        "O Android só compartilha o nome do Wi-Fi (SSID) e o BSSID com apps que têm acesso à localização. O Minha Conexão usa esse acesso só para isso.",
      status: {
        visible: "O nome do Wi-Fi está visível",
        hidden: "O nome do Wi-Fi está oculto",
        progress: "{{done}} de {{total}} passos concluídos",
      },
      sections: {
        steps: { title: "Passos" },
        manage: {
          title: "Gerenciar",
          app_permissions: {
            title: "Permissões do app",
            description:
              "Altere ou remova o acesso nas configurações do Android.",
          },
        },
      },
      steps: {
        permission: {
          done_title: "Acesso à localização",
          done_description: "Permitido.",
          title: "Permitir acesso à localização",
          description: "Necessário para ler o nome do Wi-Fi.",
          description_blocked:
            "O acesso foi negado. Permita nas configurações do Android.",
          action: "Permitir",
          action_blocked: "Abrir configurações",
        },
        precision: {
          done_title: "Localização precisa",
          done_description: "Ativada.",
          title: "Usar localização precisa",
          description:
            "A localização aproximada não basta para ler o nome do Wi-Fi.",
          description_locked: "Disponível após o passo 1.",
          action: "Abrir configurações",
        },
        services: {
          done_title: "Serviços de localização",
          done_description: "Ativados.",
          title: "Ativar os serviços de localização",
          description: "A localização está desativada neste aparelho.",
          action: "Ativar",
        },
      },
      disclaimer: "Sua localização nunca é armazenada nem compartilhada.",
    },

    appearance: {
      meta: { title: "Aparência" },
      sections: {
        theme: {
          title: "Tema",
          fields: {
            system: {
              title: "Sistema",
              description: "Segue a configuração do seu aparelho.",
            },
            light: { title: "Claro" },
            dark: { title: "Escuro" },
          },
        },
        android_dynamic_colors: {
          title: "Cores",
          fields: {
            dynamic_colors: {
              title: "Usar cores do sistema",
              description:
                "Adapta as cores com base no tema e papel de parede do dispositivo.",
              description_disabled: "Disponível quando o tema está em Sistema.",
            },
          },
        },
      },
    },

    licenses: {
      meta: { title: "Licenças" },
      description:
        "{{count}} pacotes de código aberto tornam o {{app_name}} possível.",
    },

    about: {
      meta: { title: "Sobre" },
      sections: {
        app: {
          title: "App",
          fields: {
            name: "Nome",
            version: "Versão",
            installed_at: "Instalado em",
            updated_at: "Atualizado em",
          },
        },
        device: {
          title: "Dispositivo",
          fields: {
            model: "Modelo",
            android: "Android",
          },
        },
        author: {
          title: "Autor",
          fields: {
            message: {
              greeting: "Oi, eu sou o Matheus 👋",
              story:
                "Criei o {{app_name}} porque queria entender melhor o Wi-Fi de casa: onde o sinal era bom, onde caía e por quê.",
              today:
                "Hoje ele me responde isso em poucos segundos, sem complicação.",
              closing:
                "Espero que ajude você tanto quanto me ajuda. Obrigado por usar!",
            },
            role: "Desenvolvedor do {{app_name}}",
          },
        },
        explore: {
          title: "Explorar",
          fields: {
            website: {
              title: "Site",
              description: "Saiba mais sobre o app",
            },
            play_store: {
              title: "Google Play",
              description: "Avalie ou compartilhe o app",
            },
          },
        },
        build: {
          title: "Build",
          fields: {
            package: "Identificador",
            build_id: "ID da build",
            fingerprint: "Fingerprint da build",
          },
        },
      },
    },

    language: {
      meta: { title: "Idioma" },
      sections: {
        language: {
          title: "Idioma",
          fields: {
            language: {
              en: {
                title: "English",
                description: "Inglês",
              },
              pt: {
                title: "Português (Brasil)",
                description: "Português (Brasil)",
              },
              es: {
                title: "Español",
                description: "Espanhol",
              },
            },
          },
        },
      },
    },

    network_simulation: {
      meta: { title: "Simular rede" },
      groups: {
        real: "Rede",
        wifi: "Wi-Fi",
        wifi_issues: "Problemas no Wi-Fi",
        cellular: "Rede móvel",
        other: "Outras conexões",
      },
      real: {
        title: "Rede real",
        description: "Mostra o que o celular lê agora",
      },
      scenarios: {
        wifi_excellent: "Wi-Fi excelente",
        wifi_good: "Wi-Fi bom",
        wifi_fair: "Wi-Fi razoável",
        wifi_weak: "Wi-Fi fraco",
        wifi_2_4: "Wi-Fi 2,4 GHz",
        wifi_6: "Wi-Fi 6 GHz",
        wifi_7: "Wi-Fi 7",
        wifi_near_router: "Ao lado do roteador",
        wifi_no_internet: "Wi-Fi sem internet",
        wifi_slow_link: "Link lento",
        wifi_metered: "Wi-Fi limitado",
        wifi_hidden: "Sem nome da rede",
        wifi_open: "Rede aberta",
        wifi_wep: "Rede WEP",
        wifi_old_android: "Android antigo",
        wifi_disconnected: "Wi-Fi ligado, sem rede",
        cellular_5g: "5G",
        cellular_4g_wifi_off: "4G com Wi-Fi desligado",
        cellular_3g: "3G",
        cellular_no_internet: "Rede móvel sem internet",
        ethernet: "Ethernet",
        vpn: "VPN",
        bluetooth: "Ancoragem Bluetooth",
        other: "Outra",
        offline: "Sem conexão",
        unknown: "Desconhecida",
        checking: "Verificando",
      },
      descriptions: {
        wifi_excellent: "92% · 5 GHz · 866 Mbps",
        wifi_good: "55% · 5 GHz · 433 Mbps",
        wifi_fair: "30% · 5 GHz · 144 Mbps",
        wifi_weak: "12% · 5 GHz · 24 Mbps",
        wifi_2_4: "78% · 2,4 GHz · 144 Mbps",
        wifi_6: "88% · 6 GHz · 1201 Mbps",
        wifi_7: "95% · 6 GHz · 2882 Mbps",
        wifi_near_router: "100% · -34 dBm",
        wifi_no_internet: "Conectado, mas a internet não responde",
        wifi_slow_link: "70% · 5 GHz · 12 Mbps",
        wifi_metered: "Rede marcada como limitada",
        wifi_hidden: "Como se a localização não estivesse permitida",
        wifi_open: "Sem senha · 2,4 GHz",
        wifi_wep: "Segurança antiga e fácil de quebrar",
        wifi_old_android: "Sem padrão Wi-Fi nem segurança",
        wifi_disconnected: "Wi-Fi ligado, sem nenhuma rede",
        cellular_5g: "Wi-Fi ligado",
        cellular_4g_wifi_off: "Mostra a dica de ligar o Wi-Fi",
        cellular_3g: "Mostra a dica de rede lenta",
        cellular_no_internet: "Conectado, mas a internet não responde",
        ethernet: "Conexão por cabo",
        vpn: "Tráfego passando por uma VPN",
        bluetooth: "Internet compartilhada por Bluetooth",
        other: "Tipo que o app não conhece",
        offline: "Wi-Fi e dados móveis desligados",
        unknown: "O sistema não soube dizer o tipo",
        checking: "Antes da primeira leitura",
      },
    },

    changelog: {
      meta: {
        title: "Changelog",
      },
      sections: {
        latest_version: {
          title: "Última versão",
          badge: "Novo",
          read_more: "Ler mais",
        },
        previous_versions: {
          title: "Versões anteriores",
        },
      },
      highlight_types: {
        features: "Novidades",
        improvements: "Melhorias",
        fixes: "Correções",
        infrastructure: "Bastidores",
      },
      versions: {
        meta: {
          "v1.3.0": {
            title: "Um visual novo para fechar o ano",
            date: "2026-12-28",
            description:
              "Cores com um toque de verde, uma fonte nova e uma retrospectiva do ano. Boas festas!",
          },
          "v1.2.0": {
            title: "Entenda seu Wi-Fi",
            date: "2026-12-23",
            description:
              "O sinal em dBm, o padrão e a segurança do Wi-Fi, e um toque para entender cada detalhe.",
          },
          "v1.1.0": {
            title: "Atalhos e detalhes",
            date: "2026-12-22",
            description:
              "Atalhos no ícone do app, a banda e o canal do Wi-Fi e um visual mais caprichado.",
          },
          "v1.0.1": {
            title: "Polimento e correções",
            date: "2026-12-21",
            description:
              "Pequenas correções, principalmente nos detalhes da conexão, além de melhorias de performance.",
          },
          "v1.0.0": {
            title: "Chegou a 1.0!",
            date: "2026-11-09",
            description:
              "O Minha Conexão chegou à 1.0! Obrigado a todo mundo que testou e mandou feedback pelo caminho.",
          },
          "v0.12.0": {
            title: "Um ícone novo",
            date: "2026-11-04",
            description:
              "Um ícone novo, a cópia nos detalhes da conexão está de volta e pequenos ajustes visuais em todo o app.",
          },
          "v0.11.0": {
            title: "Privacidade em primeiro lugar",
            date: "2026-11-04",
            description:
              "Configurações redesenhadas e relatórios de erro opcionais, desativados por padrão. Os detalhes da sua rede nunca saem do aparelho.",
          },
          "v0.10.0": {
            title: "Uma Início totalmente nova",
            date: "2026-11-03",
            description:
              "Uma Início redesenhada que mostra sua conexão de relance, com anel de sinal, dicas e detalhes da conexão.",
          },
          "v0.9.3": {
            title: "Pequenas melhorias",
            date: "2026-08-25",
            description:
              "Uma pequena atualização com melhorias na interface de preferências e no fluxo de publicação.",
          },
          "v0.9.2": {
            title: "Pequenos ajustes, uma base melhor",
            date: "2026-08-23",
            description:
              "Uma pequena atualização de manutenção com uma correção no link da política de privacidade e melhorias na base do projeto.",
          },
          "v0.9.1": {
            title: "Melhorias de estabilidade e qualidade",
            date: "2026-06-02",
            description:
              "Uma pequena atualização focada em estabilidade, qualidade e preparação para futuras versões.",
          },
          "v0.9.0": {
            title: "Site oficial e refinamentos",
            date: "2026-06-02",
            description:
              "Apresenta o site oficial do Minha Conexão enquanto continua evoluindo a experiência do produto e sua integração com as plataformas.",
          },
          "v0.8.0": {
            title: "Pronto para distribuição",
            date: "2026-05-21",
            description:
              "Melhorias de infraestrutura, privacidade e plataforma focadas em preparar o app para uma distribuição mais ampla.",
          },
          "v0.7.1": {
            title: "Pronto para publicação",
            date: "2026-05-08",
            description:
              "Pequenos ajustes focados em publicação, permissões e organização do projeto.",
          },
          "v0.7.0": {
            title: "Mais refinado",
            date: "2026-05-04",
            description:
              "Esta atualização traz mais fluidez, animações sutis e uma identidade visual mais refinada.",
          },
          "v0.6.0": {
            title: "Agora contando sua própria história",
            date: "2026-04-29",
            description:
              "O app agora mostra o que mudou — junto com algumas melhorias internas.",
          },
          "v0.5.0": {
            title: "Um pouco mais humano",
            date: "2026-04-23",
            description:
              "Esta atualização traz mais contexto e personalidade, deixando o app mais claro e completo.",
          },
          "v0.4.0": {
            title: "Mais controle e feedback",
            date: "2026-04-23",
            description:
              "Novas funcionalidades de rede, melhor feedback e interações mais suaves.",
          },
          "v0.3.0": {
            title: "Mais fluido e confiável",
            date: "2026-04-09",
            description:
              "Diversas correções e ajustes para deixar o app mais estável e consistente.",
          },
          "v0.2.0": {
            title: "Uma experiência mais completa",
            date: "2026-04-06",
            description:
              "Temas, haptics e múltiplos idiomas — esta atualização traz recursos que definem a experiência do app.",
          },
          "v0.1.7": {
            title: "Configurações mais organizadas",
            date: "2026-03-25",
            description:
              "Melhorias na estrutura e no layout para deixar as configurações mais claras e fáceis de usar.",
          },
          "v0.1.6": {
            title: "Melhor experiência no Android",
            date: "2026-03-25",
            description:
              "Melhorias focadas no Android, incluindo informações do dispositivo e consistência visual.",
          },
          "v0.1.5": {
            title: "Correção de estabilidade",
            date: "2026-03-24",
            description:
              "Ajustes em dependências para manter o app estável e funcionando corretamente.",
          },
          "v0.1.4": {
            title: "Navegação mais simples",
            date: "2026-03-24",
            description:
              "Adição de navegação por abas para facilitar o uso e tornar a experiência mais intuitiva.",
          },
          "v0.1.3": {
            title: "Cuidando da estabilidade",
            date: "2026-03-20",
            description:
              "Monitoramento de falhas adicionado para identificar problemas e melhorar a confiabilidade.",
          },
          "v0.1.2": {
            title: "Uma identidade mais clara",
            date: "2026-03-19",
            description:
              "Ícone e splash agora se adaptam à variante do app, facilitando identificar cada ambiente.",
          },
          "v0.1.1": {
            title: "Pequena limpeza",
            date: "2026-03-19",
            description:
              "Um ajuste interno para deixar tudo mais simples e fácil de evoluir.",
          },
          "v0.1.0": {
            title: "Um novo começo",
            date: "2026-03-19",
            description:
              "O início de uma nova fase — uma ideia simples evoluindo para um app mais estruturado.",
          },
        },
        content: {
          "v1.3.0": {
            paragraphs: [
              "Esta é a última atualização de 2026, e ela chega com um visual novo: cores com um toque de verde, que combinam com o sinal, e uma fonte nova em todo o app.",
              "Também é um bom momento para olhar para trás: foram 28 versões este ano. O ano começou com o Minha Conexão como uma ideia simples, ver o sinal do Wi-Fi sem complicação. No caminho, ele se preparou para chegar ao Google Play, ganhou um site próprio e, em novembro, uma tela inicial toda nova, com o anel de sinal e as dicas. Logo depois vieram as Configurações redesenhadas, com a privacidade como princípio, um ícone novo e, enfim, a 1.0.",
              "Em dezembro, o foco foi ir além dos números: atalhos no ícone do app, a banda e o canal do Wi-Fi, o sinal em dBm e explicações para cada detalhe, para você entender o que a sua rede está dizendo. E, para fechar, o visual que você está vendo agora.",
              "Nada disso teria a mesma graça sem quem testou, mandou ideias e acompanhou cada versão pelo caminho. Muito obrigado, de verdade.",
              "Boas festas! Que 2027 traga muita saúde, alegria e sinal forte em todos os cômodos. Até o ano que vem!",
            ],
            highlights: [
              {
                type: "improvements",
                items: [
                  "Cores novas com um toque de verde, nos temas claro e escuro.",
                  "Fonte nova em todo o app: Google Sans, com Roboto Mono para números e códigos.",
                  "O anel do ícone do app agora combina com as cores novas.",
                  "O check anima quando você escolhe uma opção nas Configurações.",
                ],
              },
            ],
          },
          "v1.2.0": {
            paragraphs: [
              "Esta versão é sobre entender o seu Wi-Fi, e não só ver os números.",
              "Os principais detalhes da conexão agora vêm com explicação: toque em um deles para ver o que o valor significa e onde a sua rede se encaixa. Explorar a sua conexão ficou bem mais interessante.",
              'A tela inicial também ficou mais exigente com o sinal: o "Excelente" agora só aparece perto do roteador. Se o seu sinal parecer um nível abaixo, a rede não piorou.',
              "Achou alguma explicação confusa? Me conta! Quero que elas façam sentido para todo mundo.",
            ],
            highlights: [
              {
                type: "features",
                items: [
                  "Sinal em dBm nos detalhes da conexão.",
                  "Padrão do Wi-Fi, como Wi-Fi 6 ou 7 (Android 11 ou mais recente).",
                  "Segurança da rede, como WPA3 (Android 12 ou mais recente).",
                  "Toque em um detalhe para ver o que ele significa e como está a sua rede.",
                  "Dicas para redes abertas e segurança ultrapassada.",
                  '"Saiba mais" nas dicas abre a explicação.',
                  "Um ponto nas Configurações avisa quando tem novidade.",
                ],
              },
              {
                type: "improvements",
                items: [
                  "Uma régua de sinal só para a tela inicial, as dicas e os detalhes.",
                  "Rede e Wi-Fi em grupos separados nos detalhes.",
                ],
              },
            ],
          },
          "v1.1.0": {
            paragraphs: [
              "Esta versão traz atalhos no ícone do app e mais alguns detalhes sobre o seu Wi-Fi.",
              "Toque e segure o ícone do app para ir direto para os detalhes da conexão, as atualizações de rede, as novidades ou o feedback. Nos detalhes da conexão, a frequência deu lugar à banda e ao canal do Wi-Fi, que são mais fáceis de comparar com o seu roteador.",
              "Os atalhos no ícone eram uma vontade antiga, e é muito bom ver eles finalmente saindo do papel. Tem ideia de outro atalho? Manda pelo próprio atalho de feedback.",
            ],
            highlights: [
              {
                type: "features",
                items: [
                  "Atalhos no ícone do app: detalhes da conexão, atualizações de rede, novidades e feedback.",
                  "Os detalhes da conexão mostram a banda (2,4, 5 ou 6 GHz) e o canal do Wi-Fi no lugar da frequência.",
                ],
              },
              {
                type: "improvements",
                items: [
                  "Listas e cards agora têm linhas separadas com cantos arredondados, mais perto do visual do Android.",
                  "As janelas usam os ícones do próprio app e uma alça de arrastar que acompanha o tema.",
                ],
              },
              {
                type: "fixes",
                items: [
                  'Se você liga a localização pelas configurações rápidas com a janela aberta, o "Permitir acesso" agora percebe e já mostra o nome da rede.',
                ],
              },
              {
                type: "infrastructure",
                items: [
                  "Versões fixas nas verificações automáticas do projeto.",
                  "Saiu o código que o app não usava mais, deixando o projeto mais enxuto e fácil de evoluir.",
                ],
              },
            ],
          },
          "v1.0.1": {
            paragraphs: [
              "Esta versão traz alguns ajustes de qualidade de vida para os fluxos que já existem.",
              "A janela com os detalhes da conexão agora responde aos toques e rola mesmo quando o conteúdo é maior que a tela, e mostrar o nome da rede guia você por cada passo até ficar pronto.",
              "Obrigado a todos pelo feedback! Como sempre, o uso e o feedback de vocês melhoram o app em cada detalhe.",
            ],
            highlights: [
              {
                type: "improvements",
                items: [
                  "Tanto a lista de licenças quanto a lista de versões rolam de forma mais suave.",
                  'O botão "Agora não" da janela do nome da rede agora vibra levemente ao tocar.',
                ],
              },
              {
                type: "fixes",
                items: [
                  "A janela com os detalhes da conexão voltou a responder aos toques, como copiar IP, SSID e BSSID ou permitir o acesso, e a rolar quando o conteúdo é maior que a tela.",
                  "Depois que você permite o acesso à localização, a janela passa para o próximo passo, como ligar a localização, e fecha sozinha quando tudo está pronto.",
                  "As cores do app agora acompanham a troca do papel de parede do dispositivo.",
                  "O texto que indica a qualidade do sinal agora muda de cor com o tema e com o papel de parede do dispositivo.",
                ],
              },
              {
                type: "infrastructure",
                items: [
                  "React Native atualizado para a versão 0.89 e Expo para o SDK 59.",
                ],
              },
            ],
          },
          "v1.0.0": {
            paragraphs: [
              "O Minha Conexão chegou à 1.0! O que começou como uma ideia simples para ver o sinal do seu Wi-Fi agora é um app completo, com uma nova Início, Configurações redesenhadas, privacidade em primeiro lugar e um ícone novo.",
              "Obrigado a todo mundo que instalou, testou e mandou feedback pelo caminho. Esta versão existe por causa de vocês.",
              "A 1.0 também capricha nos detalhes: Ver detalhes ficou mais confiável, as Configurações ganharam um novo aviso de privacidade e Sobre recebeu pequenos toques.",
            ],
            highlights: [
              {
                type: "improvements",
                items: [
                  "Novo aviso de privacidade no fim das Configurações.",
                  "Os links do Google Play e do site em Sobre agora mostram o logo do Google Play e o ícone do app.",
                  "O link do site em Sobre agora tem uma descrição curta.",
                  "Links externos agora usam uma seta para fora.",
                  "Os textos do app agora usam o nome Minha Conexão.",
                ],
              },
              {
                type: "fixes",
                items: [
                  "Os toques em Ver detalhes continuam funcionando quando a janela se expande, por exemplo quando aparece o aviso de localização.",
                  "As últimas linhas de Ver detalhes agora rolam acima da barra de navegação.",
                  "Cada linha de Ver detalhes mostra o seu próprio Copiado, mesmo quando você copia várias seguidas.",
                ],
              },
              {
                type: "infrastructure",
                items: [
                  "Licenças e Changelog agora usam uma lista mais rápida.",
                ],
              },
            ],
          },
          "v0.12.0": {
            paragraphs: [
              "O Minha Conexão ganhou um ícone novo: um anel de sinal em volta do símbolo do Wi-Fi, inspirado no anel que você vê na Início.",
              "A cópia nos detalhes da conexão está de volta. Toque no nome da rede, no BSSID ou no endereço IP em Ver detalhes para copiar. Isso havia ficado de fora da nova Início.",
              "Esta versão também traz pequenos ajustes visuais na Início, em Sobre e nas Configurações.",
            ],
            highlights: [
              {
                type: "features",
                items: [
                  "Novo ícone do app, com um anel de sinal em volta do símbolo do Wi-Fi.",
                ],
              },
              {
                type: "improvements",
                items: [
                  "Copie de novo o nome da rede, o BSSID e o endereço IP nos detalhes da conexão.",
                  "A seção do autor agora fica no fim da tela Sobre.",
                  "Tamanhos de texto e espaçamentos refinados nas dicas da Início, no botão de detalhes e nas telas de configurações.",
                ],
              },
              {
                type: "fixes",
                items: ["Corrigida a posição da foto do autor na tela Sobre."],
              },
            ],
          },
          "v0.11.0": {
            paragraphs: [
              "Privacidade não é uma feature, é um princípio. A partir desta versão, o Minha Conexão não envia nada sem o seu consentimento.",
              "Os relatórios de erro agora são opcionais e vêm desativados. Se você ativar em Configurações › Privacidade, nome da rede, BSSID e endereço IP são removidos antes do envio, e a tela nunca é gravada.",
              "As configurações também foram redesenhadas de ponta a ponta, com telas mais claras para atualizações de rede, acesso à localização, aparência, idioma e mais.",
            ],
            highlights: [
              {
                type: "features",
                items: [
                  "Configurações redesenhadas e organizadas em seções.",
                  "Nova seção Privacidade com relatórios de erro opcionais, desativados por padrão.",
                  "As atualizações de rede agora podem acontecer a cada 5 segundos.",
                  "Novas telas de Novidades e de versão.",
                ],
              },
              {
                type: "improvements",
                items: [
                  "Telas de Atualizações de rede, Acesso à localização, Aparência, Idioma, Sobre e Licenças redesenhadas.",
                  "Novo visual do switch em todo o app.",
                  "O fundo do app agora acompanha o tema.",
                  "A foto do autor vem dentro do app, então a tela Sobre não acessa mais o GitHub.",
                ],
              },
              {
                type: "infrastructure",
                items: [
                  "Os relatórios de erro não incluem mais gravações de tela e removem os detalhes da rede antes do envio.",
                  "Remoção do Expo Insights e do Expo Observe.",
                ],
              },
            ],
          },
          "v0.10.0": {
            paragraphs: [
              "O Minha Conexão ganhou uma Início totalmente nova. Tudo o que você precisa para entender sua conexão agora cabe em uma única tela, sem abas.",
              "Um anel mostra a intensidade do seu Wi-Fi, junto com o acesso à internet e a velocidade do link. Quando algo parece errado, uma dica curta explica o que está acontecendo e como resolver.",
              "Esta versão também atualiza o app para o Expo SDK 58 e traz uma nova fonte, a Geist, para o app inteiro.",
            ],
            highlights: [
              {
                type: "features",
                items: [
                  "Tela inicial redesenhada com um anel de intensidade do sinal.",
                  "Dicas para sinal fraco, falta de acesso à internet, link lento e mais.",
                  "Detalhes da conexão em uma bottom sheet para cada tipo de conexão.",
                  "Fluxo guiado para mostrar o nome da sua rede Wi-Fi.",
                ],
              },
              {
                type: "improvements",
                items: [
                  "Removida a barra de abas: as configurações ficam a um toque da tela inicial.",
                  "Nova fonte Geist em todo o app.",
                  "Animações mais suaves quando a conexão muda.",
                  "O app agora fica sempre na orientação retrato.",
                ],
              },
              {
                type: "infrastructure",
                items: [
                  "Atualizado para o Expo SDK 58.",
                  "Dependências do projeto atualizadas.",
                ],
              },
            ],
          },
          "v0.9.3": {
            paragraphs: [
              "Esta atualização traz algumas pequenas melhorias para o app.",
              "A interface das preferências foi refinada, junto com alguns ajustes no processo de publicação e manutenção do projeto.",
            ],
            highlights: [
              {
                type: "improvements",
                items: [
                  "Interface das preferências refinada.",
                  "Melhorado o posicionamento dos controles nas configurações.",
                  "Atualizado o fluxo de publicação da versão Android.",
                ],
              },
            ],
          },
          "v0.9.2": {
            paragraphs: [
              "Esta é uma pequena atualização de manutenção focada em manter o Minha Conexão confiável e preparado para o que vem pela frente.",
              "A principal mudança visível para o usuário corrige um link incorreto na página de política de privacidade, enquanto o projeto também recebeu melhorias em dependências, CI, analytics e qualidade de código.",
              "Também adicionamos as bases para o projeto open source, incluindo um novo README, diretrizes de contribuição, Código de Conduta e licença MIT.",
            ],
            highlights: [
              {
                type: "improvements",
                items: [
                  "Melhoramos a documentação e as diretrizes do projeto open source.",
                  "Atualizamos dependências e ferramentas de desenvolvimento.",
                  "Melhoramos a configuração do workflow de CI.",
                  "Aprimoramos a medição de performance da aplicação.",
                ],
              },
              {
                type: "fixes",
                items: [
                  "Corrigimos um link externo incorreto na página de política de privacidade.",
                  "Corrigimos problemas de lint no projeto.",
                ],
              },
            ],
          },
          "v0.9.1": {
            paragraphs: [
              "Esta atualização é focada em melhorias de estabilidade e qualidade do projeto.",
              "Embora não traga grandes funcionalidades visíveis para o usuário, diversos ajustes foram realizados nos bastidores para tornar futuras atualizações mais confiáveis e fáceis de manter.",
              "O resultado é um fluxo de desenvolvimento mais saudável e uma base mais sólida para as próximas versões.",
            ],
            highlights: [
              {
                type: "improvements",
                items: [
                  "Melhoria da estabilidade geral do projeto.",
                  "Refinamento da qualidade e consistência interna do código.",
                  "Melhorias no processo de preparação de novas versões.",
                ],
              },
              {
                type: "fixes",
                items: [
                  "Correção de um problema relacionado à seção do autor.",
                ],
              },
            ],
          },
          "v0.9.0": {
            paragraphs: [
              "Esta versão apresenta o site oficial do Minha Conexão, reunindo a Política de Privacidade, o Changelog e os recursos de suporte em um único lugar.",
              "Também inclui diversos refinamentos na experiência do aplicativo, tornando as Configurações mais organizadas e melhorando o comportamento das Dynamic Colors em dispositivos Android compatíveis.",
              "Nos bastidores, a observabilidade e os fluxos de distribuição continuam evoluindo, ajudando a preparar o projeto para seu futuro lançamento público.",
            ],
            highlights: [
              {
                type: "improvements",
                items: [
                  "Reorganização das seções de Configurações para facilitar a navegação.",
                  "Melhoria na verificação de disponibilidade das Dynamic Colors em dispositivos Android compatíveis.",
                  "Atualização do link da Política de Privacidade para o site oficial.",
                ],
              },
              {
                type: "infrastructure",
                items: [
                  "Configuração do Expo Observe para observabilidade do aplicativo.",
                  "Melhorias nos diagnósticos do fluxo de envio para produção no Android.",
                  "Atualização da configuração da trilha de distribuição Android.",
                  "Atualização das dependências do projeto.",
                ],
              },
            ],
          },
          "v0.8.0": {
            paragraphs: [
              "Esta atualização foca em infraestrutura, atualizações de plataforma e preparação geral do app para distribuição.",
              "Grande parte do trabalho desta versão aconteceu nos bastidores — melhorando a base do projeto, modernizando dependências e refinando o comportamento do app entre Android e iOS.",
              "A versão também adiciona acesso direto à Política de Privacidade externa a partir do app, deixando a experiência mais transparente e completa.",
            ],
            highlights: [
              {
                type: "improvements",
                items: [
                  "Expansão do suporte a cores dinâmicas no Android para SDK 31 ou superior.",
                  "Adicionadas traduções ausentes relacionadas à conexão celular.",
                  "Melhorado o fluxo de permissões ao ativar os serviços de localização.",
                  "Adicionado link direto para a Política de Privacidade externa.",
                ],
              },
              {
                type: "infrastructure",
                items: [
                  "Migração do projeto para o Expo SDK 56.",
                  "Migração dos imports de navegação do React Navigation para Expo Router.",
                  "Configuração do fluxo automatizado de build e submit de produção para Android.",
                  "Atualização dos requisitos mínimos da EAS CLI.",
                  "Movido o carregamento de fontes para um hook dedicado.",
                ],
              },
              {
                type: "fixes",
                items: [
                  "Removidas descrições não utilizadas da seção celular.",
                  "Melhorado o comportamento da bottom sheet de permissões após conceder permissões.",
                ],
              },
            ],
          },
          "v0.7.1": {
            paragraphs: [
              "Esta atualização foca na preparação do app para distribuição em produção e publicação nas lojas.",
              "Algumas configurações internas e permissões do Android foram ajustadas para manter o app mais limpo e alinhado com os requisitos das plataformas.",
            ],
            highlights: [
              {
                type: "improvements",
                items: [
                  "Removida permissão desnecessária de foreground location no Android",
                  "Atualizado o nome de pacote do projeto para o novo namespace",
                  "Atualizações gerais de dependências e manutenção",
                ],
              },
            ],
          },
          "v0.7.0": {
            paragraphs: [
              "Esta atualização foca em deixar o app mais fluido e agradável de usar.",
              "Pequenas animações, ajustes visuais e melhorias de consistência ajudam a criar uma experiência mais refinada no dia a dia.",
            ],
            highlights: [
              {
                type: "features",
                items: [
                  "Animação adicionada ao botão de atualização de rede",
                  "Animações suaves de entrada nos cards da tela inicial",
                  "Feedback animado ao copiar o BSSID",
                  "Indicador sutil de novas versões no changelog",
                ],
              },
              {
                type: "improvements",
                items: [
                  "Ajustes de espaçamento nos itens do changelog",
                  "Nova paleta de cores para melhor consistência visual",
                ],
              },
              {
                type: "infrastructure",
                items: [
                  "Novo ícone e splash screen do app",
                  "Melhoria na qualidade e proporção dos ícones",
                  "Refinamento do ícone adaptativo no Android",
                ],
              },
            ],
          },
          "v0.6.0": {
            paragraphs: [
              "Esta atualização traz o changelog dentro do próprio app, facilitando acompanhar sua evolução ao longo do tempo.",
              "Também inclui melhorias estruturais e visuais para manter tudo mais limpo, consistente e fácil de evoluir.",
            ],
            highlights: [
              {
                type: "features",
                items: ["Adição do changelog dentro do app"],
              },
              {
                type: "improvements",
                items: [
                  "Ajustes tipográficos com melhor espaçamento entre letras",
                  "Melhoria na estrutura dos metadados do changelog",
                ],
              },
              {
                type: "infrastructure",
                items: [
                  "Refatoração dos providers em uma única estrutura",
                  "Atualização de dependências",
                ],
              },
            ],
          },
          "v0.5.0": {
            paragraphs: [
              "Esta atualização adiciona mais contexto e personalidade ao app.",
              "Pequenas melhorias foram feitas para tornar a experiência mais clara e completa.",
            ],
            highlights: [
              {
                type: "features",
                items: ["Adição da seção de autor na tela About"],
              },
              {
                type: "improvements",
                items: [
                  "Melhoria nas seções da tela About",
                  "Banner de ambiente (dev/preview)",
                  "Traduções baseadas em variante",
                ],
              },
              {
                type: "fixes",
                items: ["Melhoria no comportamento de atualização de rede"],
              },
            ],
          },
          "v0.4.0": {
            paragraphs: [
              "Esta atualização traz mais controle sobre as informações de rede e melhora o feedback das interações.",
              "Também adiciona melhorias em permissões, animações e atualizações em tempo real.",
            ],
            highlights: [
              {
                type: "features",
                items: [
                  "Gerenciador de atualizações de rede",
                  "Cópia do BSSID",
                  "Barra animada de intensidade de sinal",
                  "Gerenciamento de permissões de localização",
                ],
              },
              {
                type: "improvements",
                items: [
                  "Melhoria no feedback de toque no Android",
                  "Preferência de haptics",
                  "Ajustes no botão de atualização",
                  "Melhorias nas traduções",
                ],
              },
              {
                type: "fixes",
                items: ["Correção na exibição de valores de download"],
              },
            ],
          },
          "v0.3.0": {
            paragraphs: [
              "Esta atualização foca em refinamentos e melhorias de estabilidade.",
              "Diversas correções e ajustes visuais foram feitos para tornar o app mais consistente.",
            ],
            highlights: [
              {
                type: "features",
                items: [
                  "Aviso de privacidade nas configurações",
                  "Exibição do SSID no Android",
                ],
              },
              {
                type: "improvements",
                items: [
                  "Adição de botão de atualização",
                  "Melhorias no sistema de temas",
                  "Refinamento da tela About e textos dinâmicos",
                  "Ajustes visuais gerais",
                ],
              },
              {
                type: "fixes",
                items: [
                  "Correção de traduções na tela inicial",
                  "Correção de valores de download e exibição",
                  "Ajustes em campos de performance",
                ],
              },
            ],
          },
          "v0.2.0": {
            paragraphs: [
              "Esta atualização representa um grande avanço, trazendo funcionalidades que definem a experiência do app.",
              "Foram adicionados temas, feedback háptico e internacionalização, além de diversas melhorias de layout, performance e consistência.",
            ],
            highlights: [
              {
                type: "features",
                items: [
                  "Suporte a temas com persistência",
                  "Adição de feedback háptico",
                  "Internacionalização (i18n)",
                ],
              },
              {
                type: "improvements",
                items: [
                  "Melhoria na estrutura e layout da tela inicial",
                  "Ajustes nos headers do iOS e consistência visual",
                  "Refinamento das seções de configurações",
                ],
              },
              {
                type: "infrastructure",
                items: [
                  "Migração da lista de licenças para lista virtualizada",
                  "Melhorias na configuração do app",
                  "Atualização de dependências",
                ],
              },
            ],
          },
          "v0.1.7": {
            paragraphs: [
              "Esta atualização melhora a experiência das configurações com ajustes de layout, nomes e estrutura.",
              "A navegação ficou mais clara e consistente.",
            ],
            highlights: [
              {
                type: "improvements",
                items: [
                  "Melhoria nos nomes e estilos das configurações no Android",
                  "Refinamento da estrutura das configurações",
                  "Ajustes menores de layout e estilo",
                ],
              },
            ],
          },
          "v0.1.6": {
            paragraphs: [
              "Esta atualização foca em melhorias na experiência Android e na correção de pequenos problemas na tela About.",
              "Também adiciona informações do dispositivo para maior visibilidade.",
            ],
            highlights: [
              {
                type: "improvements",
                items: [
                  "Uso de cores dinâmicas Material 3 no Android",
                  "Adição de informações do dispositivo Android",
                ],
              },
              {
                type: "fixes",
                items: [
                  "Correção de importação inválida de cores na tela About",
                ],
              },
            ],
          },
          "v0.1.5": {
            paragraphs: [
              "Esta atualização corrige um problema relacionado à dependência do Sentry ao retornar para uma versão mais estável.",
            ],
            highlights: [
              {
                type: "fixes",
                items: [
                  "Rollback da dependência do Sentry para uma versão estável",
                ],
              },
            ],
          },
          "v0.1.4": {
            paragraphs: [
              "Esta atualização introduz navegação por abas, facilitando a navegação entre as diferentes seções do app.",
            ],
            highlights: [
              {
                type: "improvements",
                items: ["Adição de navegação baseada em abas"],
              },
            ],
          },
          "v0.1.3": {
            paragraphs: [
              "Esta atualização introduz o uso do Sentry para monitoramento de falhas, permitindo identificar melhor problemas inesperados e melhorar a estabilidade do app.",
            ],
            highlights: [
              {
                type: "infrastructure",
                items: ["Adição do Sentry para monitoramento de falhas"],
              },
            ],
          },
          "v0.1.2": {
            paragraphs: [
              "Esta atualização traz melhorias visuais ao configurar o ícone do app e a splash screen de acordo com a variante atual.",
              "Isso ajuda a diferenciar melhor os ambientes de desenvolvimento, preview e produção, facilitando identificar qual versão do app está em uso.",
            ],
            highlights: [
              {
                type: "improvements",
                items: [
                  "Configuração do ícone do app baseada na variante",
                  "Configuração da splash screen baseada na variante",
                ],
              },
            ],
          },
          "v0.1.1": {
            paragraphs: [
              "Esta atualização foca em uma pequena limpeza na configuração do app, deixando tudo mais simples e fácil de evoluir daqui pra frente.",
            ],
            highlights: [
              {
                type: "infrastructure",
                items: [
                  "Remoção das definições de cores da configuração do app",
                ],
              },
            ],
          },
          "v0.1.0": {
            paragraphs: [
              "Esta versão marca o início de uma nova fase do Minha Conexão.",
              "O projeto começou lá em março de 2024 como uma ideia simples. Depois de um tempo, retomei o desenvolvimento com uma direção mais clara e um fluxo mais estruturado — com pull requests, versionamento e organização do processo.",
              "A partir daqui, a ideia é evoluir o app aos poucos, com foco em clareza, consistência e uma melhor experiência geral.",
            ],
            highlights: [
              {
                type: "improvements",
                items: [
                  "Migração para Expo SDK 55",
                  "Configuração de builds de desenvolvimento e preview",
                  "Introdução de variantes de build (development, preview, production)",
                  "Configuração do dev client",
                  "Estrutura base de UI com Expo UI",
                  "Ajustes de configuração e lint",
                ],
              },
              {
                type: "infrastructure",
                items: [
                  "Configuração de versionamento remoto via EAS",
                  "Workflows de CI para builds de preview",
                  "Atualização de dependências e limpeza do projeto",
                ],
              },
            ],
          },
        },
      },
    },
  },
};

export default pt;
export type Translations = typeof pt;
