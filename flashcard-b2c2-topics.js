/**
 * Bộ từ có sẵn: B2 / C1 / C2 theo chủ đề.
 * - back: tiếng Việt có dấu
 * - ipa: phiên âm (ước lượng phổ biến; có thể chỉnh tay)
 * - grammar: gợi ý cho Speaking (mẫu câu)
 */
(function () {
    function W(en, ipa, vi, level, family) {
      return { front: en, ipa: ipa || "", back: vi, level, family: Array.isArray(family) ? family : [] };
    }
  
    const academicCards = [
      W("hypothesis", "/haɪˈpɒθəsɪs/", "giả thuyết", "B2", [
        { pos: "n", word: "hypothesis", vi: "giả thuyết" },
        { pos: "v", word: "hypothesize", vi: "đưa ra giả thuyết" },
        { pos: "adj", word: "hypothetical", vi: "giả định; thuộc giả thuyết" }
      ]),
      W("methodology", "/ˌmeθəˈdɒlədʒi/", "phương pháp luận", "B2", [
        { pos: "n", word: "method", vi: "phương pháp" },
        { pos: "n", word: "methodology", vi: "phương pháp luận" },
        { pos: "adj", word: "methodological", vi: "thuộc phương pháp luận" },
        { pos: "adv", word: "methodically", vi: "một cách có hệ thống" }
      ]),
      W("abstract", "/ˈæbstrækt/", "tóm tắt luận văn / khái quát", "B2"),
      W("literature review", "/ˈlɪtrətʃə rɪˈvjuː/", "tổng quan tài liệu", "B2"),
      W("empirical", "/ɪmˈpɪrɪkl/", "thực nghiệm; dựa trên quan sát", "C1", [
        { pos: "adj", word: "empirical", vi: "thực nghiệm; dựa trên dữ liệu" },
        { pos: "n", word: "empiricism", vi: "chủ nghĩa kinh nghiệm" }
      ]),
      W("longitudinal study", "/ˌlɒndʒɪˈtjuːdnl ˈstʌdi/", "nghiên cứu theo dõi dài hạn", "C1"),
      W("cross-sectional", "/ˌkrɒsˈsekʃənl/", "cắt ngang (một thời điểm)", "C1"),
      W("peer review", "/ˈpɪə rɪˈvjuː/", "phản biện đồng nghiệp", "C1"),
      W("replication", "/ˌreplɪˈkeɪʃn/", "tái lập nghiên cứu", "C1"),
      W("rigorous", "/ˈrɪɡərəs/", "nghiêm ngặt; chặt chẽ", "B2"),
      W("validity", "/vəˈlɪdəti/", "độ giá trị (đo lường)", "B2"),
      W("reliability", "/rɪˌlaɪəˈbɪləti/", "độ tin cậy (đo lường)", "B2"),
      W("bias", "/ˈbaɪəs/", "thiên kiến; sai lệch hệ thống", "B2", [
        { pos: "n", word: "bias", vi: "thiên kiến" },
        { pos: "adj", word: "biased", vi: "thiên vị" },
        { pos: "v", word: "bias", vi: "làm lệch; gây thiên kiến" }
      ]),
      W("confounding variable", "/kənˈfaʊndɪŋ ˈveəriəbl/", "biến nhiễu", "C1"),
      W("statistical significance", "/stəˈtɪstɪkl sɪɡˈnɪfɪkəns/", "ý nghĩa thống kê", "C1"),
      W("causation", "/kɔːˈzeɪʃn/", "quan hệ nhân quả", "C1"),
      W("correlation", "/ˌkɒrəˈleɪʃn/", "tương quan (không đồng nghĩa nhân quả)", "B2"),
      W("extrapolate", "/ɪkˈstræpəleɪt/", "ngoại suy; suy rộng", "C2"),
      W("epistemology", "/ɪˌpɪstɪˈmɒlədʒi/", "nhận thức luận", "C2"),
      W("ontology", "/ɒnˈtɒlədʒi/", "bản thể luận", "C2"),
      W("paradigm shift", "/ˈpærədaɪm ʃɪft/", "chuyển dịch mô hình tư duy", "C1"),
      W("falsifiability", "/ˌfɔːlsɪfaɪəˈbɪləti/", "khả năng bị bác bỏ (Popper)", "C2"),
      W("tenure", "/ˈtenjə(r)/", "biên chế (giáo sư)", "C1"),
      W("dissertation", "/ˌdɪsəˈteɪʃn/", "luận án tiến sĩ", "B2"),
      W("thesis", "/ˈθiːsɪs/", "luận văn (thạc sĩ/ cử nhân)", "B2"),
      W("citation", "/saɪˈteɪʃn/", "trích dẫn", "B2"),
      W("plagiarism", "/ˈpleɪdʒərɪzəm/", "đạo văn", "B2"),
      W("acknowledgements", "/əkˈnɒlɪdʒmənts/", "lời cảm ơn (trong luận)", "C1"),
      W("appendix", "/əˈpendɪks/", "phụ lục", "B2"),
      W("implication", "/ˌɪmplɪˈkeɪʃn/", "hàm ý; ý nghĩa mở rộng", "B2"),
      W("limitation", "/ˌlɪmɪˈteɪʃn/", "hạn chế (nghiên cứu)", "B2"),
      W("delimitation", "/diˌlɪmɪˈteɪʃn/", "phạm vi nghiên cứu", "C1"),
      W("synthesis", "/ˈsɪnθəsɪs/", "tổng hợp; tổng quát hóa", "C1"),
      W("framework", "/ˈfreɪmwɜːk/", "khung lý thuyết", "B2"),
      W("construct", "/ˈkɒnstrʌkt/", "khái niệm cấu thành (trong đo lường)", "C1"),
      W("operational definition", "/ˌɒpəˈreɪʃənl ˌdefɪˈnɪʃn/", "định nghĩa vận hành", "C2")
    ];
  
    const businessCards = [
      W("liquidity", "/lɪˈkwɪdəti/", "thanh khoản", "B2", [
        { pos: "n", word: "liquidity", vi: "tính thanh khoản" },
        { pos: "adj", word: "liquid", vi: "dạng lỏng; (tài chính) thanh khoản" }
      ]),
      W("leverage", "/ˈliːvərɪdʒ/", "đòn bẩy tài chính", "B2"),
      W("merger", "/ˈmɜːdʒə(r)/", "sáp nhập doanh nghiệp", "B2"),
      W("acquisition", "/ˌækwɪˈzɪʃn/", "mua lại doanh nghiệp", "B2"),
      W("stakeholder", "/ˈsteɪkhəʊldə(r)/", "bên liên quan; người có lợi ích", "B2"),
      W("quarterly earnings", "/ˈkwɔːtəli ˈɜːnɪŋz/", "lợi nhuận theo quý", "B2"),
      W("due diligence", "/ˌdjuː ˈdɪlɪdʒəns/", "thẩm định pháp lý / tài chính", "C1"),
      W("insolvency", "/ɪnˈsɒlvənsi/", "mất khả năng thanh toán", "C1", [
        { pos: "n", word: "insolvency", vi: "mất khả năng thanh toán" },
        { pos: "adj", word: "insolvent", vi: "mất khả năng thanh toán" }
      ]),
      W("arbitrage", "/ˈɑːbɪtrɑːʒ/", "kinh doanh chênh lệch giá", "C1"),
      W("underwriting", "/ˈʌndəraɪtɪŋ/", "bảo lãnh phát hành (chứng khoán)", "C2"),
      W("fiduciary duty", "/fɪˈdjuːʃəri ˈdjuːti/", "nghĩa vụ ủy thác", "C2"),
      W("bond yield", "/bɒnd jiːld/", "lợi suất trái phiếu", "C1"),
      W("equity", "/ˈekwəti/", "vốn chủ sở hữu; cổ phần", "B2"),
      W("liability", "/ˌlaɪəˈbɪləti/", "nợ phải trả; trách nhiệm pháp lý", "B2"),
      W("depreciation", "/dɪˌpriːʃiˈeɪʃn/", "khấu hao", "B2"),
      W("amortization", "/əˌmɔːtaɪˈzeɪʃn/", "phân bổ dần (chi phí / nợ)", "C1"),
      W("cash flow", "/ˈkæʃ fləʊ/", "dòng tiền", "B2"),
      W("working capital", "/ˈwɜːkɪŋ ˈkæpɪtl/", "vốn lưu động", "C1"),
      W("hedging", "/ˈhedʒɪŋ/", "phòng ngừa rủi ro (tài chính)", "C1"),
      W("derivative", "/dɪˈrɪvətɪv/", "phái sinh (công cụ tài chính)", "C1"),
      W("volatility", "/ˌvɒləˈtɪləti/", "biến động (giá)", "B2"),
      W("default", "/dɪˈfɔːlt/", "vỡ nợ; không thực hiện nghĩa vụ", "B2"),
      W("bankruptcy", "/ˈbæŋkrʌptsi/", "phá sản", "B2"),
      W("subsidy", "/ˈsʌbsədi/", "trợ cấp; trợ giá", "B2"),
      W("austerity", "/ɒˈsterəti/", "thắt lưng buộc bụng (chính sách)", "C1"),
      W("fiscal policy", "/ˈfɪskl ˈpɒləsi/", "chính sách tài khóa", "C1"),
      W("monetary policy", "/ˈmʌnɪtri ˈpɒləsi/", "chính sách tiền tệ", "C1"),
      W("inflation", "/ɪnˈfleɪʃn/", "lạm phát", "B2"),
      W("recession", "/rɪˈseʃn/", "suy thoái", "B2"),
      W("market capitalization", "/ˈkæpɪtəlaɪˈzeɪʃn/", "vốn hóa thị trường", "C1"),
      W("dividend", "/ˈdɪvɪdend/", "cổ tức", "B2"),
      W("IPO", "/ˌaɪ piː ˈəʊ/", "phát hành lần đầu ra công chúng", "B2"),
      W("synergy", "/ˈsɪnədʒi/", "hiệp lực; tác dụng cộng hưởng", "C1"),
      W("divestiture", "/daɪˈvestɪtʃə(r)/", "thoái vốn; bán bớt tài sản", "C2"),
      W("goodwill", "/ˌɡʊdˈwɪl/", "lợi thế thương mại (mua bán DN)", "C1")
    ];
  
    const techCards = [
      W("latency", "/ˈleɪtnsi/", "độ trễ (mạng / hệ thống)", "B2", [
        { pos: "n", word: "latency", vi: "độ trễ" },
        { pos: "adj", word: "latent", vi: "tiềm ẩn; chưa bộc lộ" }
      ]),
      W("scalability", "/ˌskeɪləˈbɪləti/", "khả năng mở rộng", "B2"),
      W("throughput", "/ˈθruːpʊt/", "thông lượng; công suất xử lý", "B2"),
      W("encryption", "/ɪnˈkrɪpʃn/", "mã hóa", "B2"),
      W("authentication", "/ɔːˌθentɪˈkeɪʃn/", "xác thực danh tính", "B2", [
        { pos: "n", word: "authentication", vi: "xác thực" },
        { pos: "v", word: "authenticate", vi: "xác thực" },
        { pos: "adj", word: "authentic", vi: "xác thực; chính thống" }
      ]),
      W("authorization", "/ˌɔːθəraɪˈzeɪʃn/", "ủy quyền truy cập", "B2"),
      W("hashing", "/ˈhæʃɪŋ/", "băm (mật mã)", "C1"),
      W("checksum", "/ˈtʃeksʌm/", "mã kiểm tra tính toàn vẹn", "C1"),
      W("idempotent", "/ˌaɪdemˈpəʊtnt/", "lũy đẳng (gọi API nhiều lần cho cùng kết quả)", "C2"),
      W("fine-tuning", "/ˌfaɪn ˈtjuːnɪŋ/", "tinh chỉnh mô hình (AI)", "C1"),
      W("hallucination", "/həˌluːsɪˈneɪʃn/", "ảo giác (LLM tạo thông tin sai)", "C1"),
      W("vector database", "/ˈvektə ˈdeɪtəbeɪs/", "cơ sở dữ liệu vector", "C1"),
      W("embedding", "/ɪmˈbedɪŋ/", "nhúng vector (biểu diễn ngữ nghĩa)", "C1"),
      W("backpropagation", "/ˌbækprɒpəˈɡeɪʃn/", "lan truyền ngược (học sâu)", "C2"),
      W("adversarial attack", "/ˌædvəˈseəriəl əˈtæk/", "tấn công đối kháng (đối với mô hình)", "C2"),
      W("overfitting", "/ˌəʊvəˈfɪtɪŋ/", "khớp quá mức (học máy)", "C1"),
      W("regularization", "/ˌreɡjələraɪˈzeɪʃn/", "điều chuẩn hóa (mô hình)", "C2"),
      W("containerization", "/kənˌteɪnəraɪˈzeɪʃn/", "đóng gói ứng dụng (Docker)", "C1"),
      W("orchestration", "/ˌɔːkɪˈstreɪʃn/", "điều phối dịch vụ (Kubernetes)", "C1"),
      W("middleware", "/ˈmɪdlweə(r)/", "phần mềm trung gian", "B2"),
      W("race condition", "/reɪs kənˈdɪʃn/", "đua tiến trình (lỗi đồng thời)", "C1"),
      W("deadlock", "/ˈdedlɒk/", "kẹt khóa (đồng thời)", "C1"),
      W("throttling", "/ˈθrɒtlɪŋ/", "giới hạn tốc độ gọi API", "C1"),
      W("circuit breaker", "/ˈsɜːkɪt ˌbreɪkə(r)/", "ngắt mạch (chống sập hệ thống)", "C1"),
      W("observability", "/əbˌzɜːvəˈbɪləti/", "khả năng quan sát hệ thống (log, metric)", "C1"),
      W("telemetry", "/təˈlemətri/", "thu thập số liệu từ xa", "C1"),
      W("immutable", "/ɪˈmjuːtəbl/", "bất biến (không đổi được)", "C1"),
      W("deterministic", "/dɪˌtɜːmɪˈnɪstɪk/", "xác định (cùng input cho cùng output)", "C2"),
      W("heuristic", "/hjʊəˈrɪstɪk/", "thuật giải heuristic", "C1"),
      W("benchmark", "/ˈbentʃmɑːk/", "điểm chuẩn so sánh hiệu năng", "B2"),
      W("inference", "/ˈɪnfərəns/", "suy luận (mô hình)", "C1"),
      W("tokenization", "/ˌtəʊkənaɪˈzeɪʃn/", "tách token (NLP)", "C1"),
      W("gradient", "/ˈɡreɪdiənt/", "gradient (tối ưu)", "C1"),
      W("hyperparameter", "/ˌhaɪpəˈpærəmɪtə(r)/", "siêu tham số", "C2"),
      W("zero-shot learning", "/ˈzɪərəʊ ʃɒt/", "học không ví dụ (zero-shot)", "C2")
    ];
  
    const envCards = [
      W("carbon footprint", "/ˈkɑːbən ˈfʊtprɪnt/", "dấu chân carbon", "B2"),
      W("biodiversity", "/ˌbaɪəʊdaɪˈvɜːsəti/", "đa dạng sinh học", "B2"),
      W("deforestation", "/ˌdiːˌfɒrɪˈsteɪʃn/", "phá rừng", "B2"),
      W("reforestation", "/ˌriːˌfɒrɪˈsteɪʃn/", "trồng rừng lại", "B2"),
      W("sustainability", "/səˌsteɪnəˈbɪləti/", "tính bền vững", "B2", [
        { pos: "n", word: "sustainability", vi: "tính bền vững" },
        { pos: "adj", word: "sustainable", vi: "bền vững" },
        { pos: "v", word: "sustain", vi: "duy trì" }
      ]),
      W("precipitation", "/prɪˌsɪpɪˈteɪʃn/", "lượng mưa; kết tủa", "B2"),
      W("mitigation", "/ˌmɪtɪˈɡeɪʃn/", "giảm nhẹ tác hại", "C1"),
      W("adaptation", "/ˌædæpˈteɪʃn/", "thích nghi (với biến đổi khí hậu)", "B2"),
      W("resilience", "/rɪˈzɪliəns/", "khả năng phục hồi", "C1"),
      W("circular economy", "/ˈsɜːkjələ iˈkɒnəmi/", "kinh tế tuần hoàn", "C1"),
      W("runoff", "/ˈrʌnɒf/", "dòng chảy mặt (nước mưa)", "C1"),
      W("tipping point", "/ˈtɪpɪŋ pɔɪnt/", "điểm uốn; ngưỡng bùng phát", "C1"),
      W("anthropogenic", "/ˌænθrəpəˈdʒenɪk/", "do con người gây ra", "C2"),
      W("ecosystem", "/ˈiːkəʊsɪstəm/", "hệ sinh thái", "B2"),
      W("habitat", "/ˈhæbɪtæt/", "môi trường sống", "B2"),
      W("invasive species", "/ɪnˈveɪsɪv ˈspiːʃiːz/", "loài xâm lấn", "C1"),
      W("carbon offset", "/ˈɒfset/", "bù trừ carbon", "C1"),
      W("renewable energy", "/rɪˈnjuːəbl ˈenədʒi/", "năng lượng tái tạo", "B2"),
      W("fossil fuels", "/ˈfɒsl fjuːəlz/", "nhiên liệu hóa thạch", "B2"),
      W("greenhouse gases", "/ˈɡriːnhaʊs ˈɡæsɪz/", "khí nhà kính", "B2"),
      W("emissions", "/iˈmɪʃnz/", "lượng phát thải", "B2"),
      W("sequestration", "/ˌsiːkwesˈtreɪʃn/", "thu giữ carbon (trong đất/rừng)", "C2"),
      W("biodiversity hotspot", "/ˈhɒtspɒt/", "điểm nóng đa dạng sinh học", "C2"),
      W("acidification", "/əˌsɪdɪfɪˈkeɪʃn/", "axit hóa (đại dương)", "C1"),
      W("desertification", "/dɪˌzɜːtɪfɪˈkeɪʃn/", "sa mạc hóa", "C1"),
      W("wetland", "/ˈwetlənd/", "vùng đất ngập nước", "B2"),
      W("watershed", "/ˈwɔːtəʃed/", "lưu vực sông", "C1"),
      W("contamination", "/kənˌtæmɪˈneɪʃn/", "ô nhiễm", "B2"),
      W("remediation", "/rɪˌmiːdiˈeɪʃn/", "khắc phục ô nhiễm", "C1"),
      W("landfill", "/ˈlændfɪl/", "bãi chôn lấp", "B2"),
      W("single-use plastic", "/ˈsɪŋɡl juːs ˈplæstɪk/", "nhựa dùng một lần", "B2"),
      W("microplastics", "/ˈmaɪkrəʊplæstɪks/", "vi nhựa", "C1"),
      W("biodiversity loss", "/lɒs/", "mất đa dạng sinh học", "C1"),
      W("net zero", "/net ˈzɪərəʊ/", "phát thải ròng bằng không", "C1"),
      W("decarbonization", "/diːˌkɑːbənaɪˈzeɪʃn/", "khử carbon", "C1")
    ];
  
    const healthCards = [
      W("prognosis", "/prɒɡˈnəʊsɪs/", "tiên lượng bệnh", "C1"),
      W("benign", "/bɪˈnaɪn/", "lành tính (u)", "B2"),
      W("malignant", "/məˈlɪɡnənt/", "ác tính", "B2"),
      W("placebo", "/pləˈsiːbəʊ/", "thuốc giả; hiệu ứng giả dược", "B2"),
      W("dosage", "/ˈdəʊsɪdʒ/", "liều dùng", "B2"),
      W("outpatient", "/ˈaʊtpeɪʃnt/", "bệnh nhân ngoại trú", "C1"),
      W("inpatient", "/ˈɪnpeɪʃnt/", "bệnh nhân nội trú", "C1"),
      W("remission", "/rɪˈmɪʃn/", "thuyên giảm (bệnh)", "C1"),
      W("relapse", "/ˈriːlæps/", "tái phát", "C1"),
      W("comorbidity", "/ˌkəʊmɔːˈbɪdəti/", "bệnh đồng mắc", "C2"),
      W("immunocompromised", "/ˌɪmjunəʊˈkɒmprəmaɪzd/", "suy giảm miễn dịch", "C2"),
      W("contraindication", "/ˌkɒntrəˌɪndɪˈkeɪʃn/", "chống chỉ định (dùng thuốc)", "C2"),
      W("adverse effect", "/ˈædvɜːs ɪˈfekt/", "tác dụng phụ", "B2"),
      W("clinical trial", "/ˈklɪnɪkl traɪəl/", "thử nghiệm lâm sàng", "C1"),
      W("double-blind study", "/ˈstʌdi/", "nghiên cứu mù đôi", "C1"),
      W("screening", "/ˈskriːnɪŋ/", "sàng lọc (bệnh)", "B2"),
      W("vaccination", "/ˌvæksɪˈneɪʃn/", "tiêm chủng", "B2"),
      W("herd immunity", "/hɜːd ɪˈmjuːnəti/", "miễn dịch cộng đồng", "C1"),
      W("pathogen", "/ˈpæθədʒən/", "mầm bệnh", "C1"),
      W("vector (disease)", "/ˈvektə(r)/", "vật chủ truyền bệnh", "C1"),
      W("antibiotic resistance", "/rɪˈzɪstəns/", "kháng kháng sinh", "C1"),
      W("sterilization", "/ˌsterəlaɪˈzeɪʃn/", "khử trùng; tiệt trùng", "C1"),
      W("anesthesia", "/ˌænɪsˈθiːziə/", "gây mê", "C1"),
      W("palpation", "/pælˈpeɪʃn/", "sờ nắn (khám)", "C2"),
      W("etiology", "/ˌiːtiˈɒlədʒi/", "nguyên nhân học", "C2"),
      W("idiopathic", "/ˌɪdiəˈpæθɪk/", "vô căn (không rõ nguyên nhân)", "C2"),
      W("syndrome", "/ˈsɪndrəʊm/", "hội chứng", "B2"),
      W("diagnosis", "/ˌdaɪəɡˈnəʊsɪs/", "chẩn đoán", "B2", [
        { pos: "n", word: "diagnosis", vi: "chẩn đoán" },
        { pos: "v", word: "diagnose", vi: "chẩn đoán" },
        { pos: "adj", word: "diagnostic", vi: "thuộc chẩn đoán" }
      ]),
      W("symptom", "/ˈsɪmptəm/", "triệu chứng", "B2"),
      W("chronic", "/ˈkrɒnɪk/", "mạn tính", "B2"),
      W("acute", "/əˈkjuːt/", "cấp tính", "B2"),
      W("metabolism", "/məˈtæbəlɪzəm/", "chuyển hóa", "C1"),
      W("inflammation", "/ˌɪnfləˈmeɪʃn/", "viêm", "B2"),
      W("hypertension", "/ˌhaɪpəˈtenʃn/", "tăng huyết áp", "B2"),
      W("hypoglycemia", "/ˌhaɪpəʊɡlaɪˈsiːmiə/", "hạ đường huyết", "C1")
    ];
  
    const societyCards = [
      W("legislation", "/ˌledʒɪsˈleɪʃn/", "lập pháp; đạo luật", "B2", [
        { pos: "n", word: "legislation", vi: "đạo luật; lập pháp" },
        { pos: "v", word: "legislate", vi: "lập pháp" },
        { pos: "n", word: "legislator", vi: "nhà lập pháp" },
        { pos: "adj", word: "legislative", vi: "thuộc lập pháp" }
      ]),
      W("jurisdiction", "/ˌdʒʊərɪsˈdɪkʃn/", "thẩm quyền; lãnh thổ pháp lý", "C1"),
      W("precedent", "/ˈpresɪdənt/", "tiền lệ (pháp lý)", "C1"),
      W("constituency", "/kənˈstɪtʃuənsi/", "cử tri; khu vực bầu cử", "C1"),
      W("subsidy", "/ˈsʌbsədi/", "trợ cấp", "B2"),
      W("austerity", "/ɒˈsterəti/", "thắt lưng buộc bụng (chính sách)", "C1"),
      W("bureaucracy", "/bjʊəˈrɒkrəsi/", "bộ máy quan liêu", "B2"),
      W("accountability", "/əˌkaʊntəˈbɪləti/", "trách nhiệm giải trình", "B2"),
      W("demographic", "/ˌdeməˈɡræfɪk/", "nhân khẩu học", "C1"),
      W("gerrymandering", "/ˈdʒerimændərɪŋ/", "chia khu bầu cử thiên vị", "C2"),
      W("lobbying", "/ˈlɒbiɪŋ/", "vận động hành lang", "C1"),
      W("campaign finance", "/faɪˈnæns/", "tài chính tranh cử", "C1"),
      W("referendum", "/ˌrefəˈrendəm/", "trưng cầu dân ý", "B2"),
      W("coalition", "/ˌkəʊəˈlɪʃn/", "liên minh (chính trị)", "C1"),
      W("incumbent", "/ɪnˈkʌmbənt/", "người đương nhiệm", "C1"),
      W("turnout", "/ˈtɜːnaʊt/", "tỷ lệ đi bầu", "B2"),
      W("polling", "/ˈpəʊlɪŋ/", "thăm dò dư luận", "B2"),
      W("mandate", "/ˈmændeɪt/", "ủy quyền; nhiệm kỳ được giao", "C1"),
      W("sanction", "/ˈsæŋkʃn/", "trừng phạt; cấm vận", "C1"),
      W("sovereignty", "/ˈsɒvrənti/", "chủ quyền", "C1"),
      W("jurisprudence", "/ˌdʒʊərɪsˈpruːdns/", "pháp lý học", "C2"),
      W("litigation", "/ˌlɪtɪˈɡeɪʃn/", "kiện tụng", "C1"),
      W("arbitration", "/ˌɑːbɪˈtreɪʃn/", "trọng tài (giải quyết tranh chấp)", "C1"),
      W("defamation", "/ˌdefəˈmeɪʃn/", "phỉ báng", "C1"),
      W("due process", "/prəʊses/", "trình tự tố tụng đúng luật", "C1"),
      W("civil liberties", "/ˈlɪbətiz/", "quyền tự do công dân", "C1"),
      W("surveillance", "/sɜːˈveɪləns/", "giám sát", "C1"),
      W("whistleblower", "/ˈwɪslbləʊə(r)/", "người tố cáo nội bộ", "C1"),
      W("corruption", "/kəˈrʌpʃn/", "tham nhũng", "B2"),
      W("transparency", "/trænsˈpærənsi/", "minh bạch", "B2"),
      W("redistribution", "/ˌriːdɪstrɪˈbjuːʃn/", "phân phối lại (thu nhập)", "C1"),
      W("welfare state", "/ˈwelfeə steɪt/", "nhà nước phúc lợi", "C1"),
      W("populism", "/ˈpɒpjəlɪzəm/", "chủ nghĩa dân túy", "C1"),
      W("authoritarianism", "/ɔːˌθɒrɪˈteəriənɪzəm/", "chủ nghĩa uy quyền", "C2"),
      W("separation of powers", "/ˈpəʊəz/", "tam quyền phân lập", "C1")
    ];
  
    function grammarAcademic() {
      return {
        title: "Gợi ý Speaking — học thuật",
        patterns: [
          {
            vi: "Trình bày quan điểm có căn cứ",
            en: "The evidence suggests that …",
            structure: "The evidence suggests that + mệnh đề",
            example: "The evidence suggests that online learning can be just as effective as traditional classes.",
            note: "Dùng khi bạn muốn nói “bằng chứng cho thấy…”."
          },
          {
            vi: "Nêu hạn chế nghiên cứu",
            en: "One limitation of this study is that …",
            structure: "One limitation of this study is that + mệnh đề",
            example: "One limitation of this study is that the sample size is relatively small.",
            note: "Rất hay trong phần Discussion."
          },
          {
            vi: "So sánh hai phương pháp",
            en: "Unlike qualitative approaches, quantitative methods …",
            structure: "Unlike A, B + V…",
            example: "Unlike qualitative approaches, quantitative methods allow us to measure changes more precisely.",
            note: "Cấu trúc đối lập rõ ràng."
          }
        ]
      };
    }
  
    function grammarBusiness() {
      return {
        title: "Gợi ý Speaking — kinh doanh / tài chính",
        patterns: [
          {
            vi: "Diễn đạt xu hướng",
            en: "We have seen a steady increase in …",
            structure: "We have seen a steady increase in + danh từ",
            example: "We have seen a steady increase in online sales over the past two quarters.",
            note: "Dùng với biểu đồ, báo cáo."
          },
          {
            vi: "Đánh giá rủi ro",
            en: "The downside is that … / The risk associated with … is …",
            structure: "The downside is that + mệnh đề / The risk associated with + N is + N/Adj",
            example: "The downside is that aggressive leverage can amplify losses during a downturn.",
            note: "Cân bằng lợi – hại."
          },
          {
            vi: "Đề xuất giải pháp",
            en: "A feasible approach would be to …",
            structure: "A feasible approach would be to + V",
            example: "A feasible approach would be to diversify revenue streams and reduce fixed costs.",
            note: "“Khả thi” nghe chuyên nghiệp hơn “possible”."
          }
        ]
      };
    }
  
    function grammarTech() {
      return {
        title: "Gợi ý Speaking — công nghệ",
        patterns: [
          {
            vi: "Mô tả vấn đề hệ thống",
            en: "The system is experiencing high latency due to …",
            structure: "The system is experiencing + vấn đề + due to + nguyên nhân",
            example: "The system is experiencing high latency due to network congestion.",
            note: "Kết nối nguyên nhân – hậu quả."
          },
          {
            vi: "Nói về bảo mật",
            en: "From a security standpoint, we should enforce …",
            structure: "From a(n) … standpoint, S + should + V",
            example: "From a security standpoint, we should enforce multi-factor authentication.",
            note: "“Standpoint” thay cho “view”."
          },
          {
            vi: "Nói về AI",
            en: "The model may hallucinate if the prompt is ambiguous.",
            structure: "S + may + V if + mệnh đề",
            example: "The model may hallucinate if the prompt is ambiguous or lacks context.",
            note: "Dùng động từ “hallucinate” như động từ trong ngữ cảnh LLM."
          }
        ]
      };
    }
  
    function grammarEnv() {
      return {
        title: "Gợi ý Speaking — môi trường",
        patterns: [
          {
            vi: "Nêu mức độ nghiêm trọng",
            en: "This poses a serious threat to biodiversity.",
            structure: "This poses a serious threat to + danh từ",
            example: "This poses a serious threat to biodiversity in coastal ecosystems.",
            note: "“pose a threat” cố định."
          },
          {
            vi: "Đề xuất hành động",
            en: "Governments should incentivize renewable energy adoption.",
            structure: "S + should + V + O",
            example: "Governments should incentivize renewable energy adoption through tax credits.",
            note: "“incentivize + noun”."
          },
          {
            vi: "Nói về trách nhiệm cá nhân",
            en: "Individuals can reduce their carbon footprint by …",
            structure: "Individuals can reduce their … by + V-ing",
            example: "Individuals can reduce their carbon footprint by using public transport more often.",
            note: "Gắn với từ “carbon footprint”."
          }
        ]
      };
    }
  
    function grammarHealth() {
      return {
        title: "Gợi ý Speaking — sức khỏe (mô tả chung)",
        patterns: [
          {
            vi: "Mô tả triệu chứng (ví dụ Speaking)",
            en: "The symptoms have persisted for several weeks.",
            structure: "The symptoms have persisted for + khoảng thời gian",
            example: "The symptoms have persisted for several weeks despite medication.",
            note: "“persist” = kéo dài."
          },
          {
            vi: "Nói về điều trị",
            en: "The doctor adjusted the dosage to minimize side effects.",
            structure: "S + adjusted the dosage to + V",
            example: "The doctor adjusted the dosage to minimize side effects and improve tolerance.",
            note: "“minimize side effects”."
          },
          {
            vi: "Thận trọng khi nói y khoa",
            en: "This information is not a substitute for professional medical advice.",
            structure: "This information is not a substitute for + N",
            example: "This information is not a substitute for professional medical advice; consult a doctor.",
            note: "Câu disclaimer hay gặp."
          }
        ]
      };
    }
  
    function grammarSociety() {
      return {
        title: "Gợi ý Speaking — xã hội / chính sách",
        patterns: [
          {
            vi: "Bày tỏ quan điểm trung tính",
            en: "There are compelling arguments on both sides.",
            structure: "There are compelling arguments on both sides (of …)",
            example: "There are compelling arguments on both sides of this policy debate.",
            note: "Khi bạn không muốn thiên vị."
          },
          {
            vi: "Nói về trách nhiệm",
            en: "Public officials should be held accountable for …",
            structure: "S + should be held accountable for + N/V-ing",
            example: "Public officials should be held accountable for misuse of public funds.",
            note: "“held accountable for”."
          },
          {
            vi: "Nói về cải cách",
            en: "Legislation alone is not sufficient without enforcement.",
            structure: "N alone is not sufficient without N",
            example: "Legislation alone is not sufficient without effective enforcement mechanisms.",
            note: "Đối chiếu luật – thực thi."
          }
        ]
      };
    }
  
    window.VOCAB_B2_C2_TOPICS = [
      { id: "academic", name: "Học thuật & đại học", grammar: grammarAcademic(), cards: academicCards },
      { id: "business", name: "Kinh doanh & tài chính", grammar: grammarBusiness(), cards: businessCards },
      { id: "tech", name: "Công nghệ & AI", grammar: grammarTech(), cards: techCards },
      { id: "environment", name: "Môi trường & khí hậu", grammar: grammarEnv(), cards: envCards },
      { id: "health", name: "Sức khỏe (từ vựng chung)", grammar: grammarHealth(), cards: healthCards },
      { id: "society", name: "Xã hội & chính sách", grammar: grammarSociety(), cards: societyCards }
    ];
  })();
  